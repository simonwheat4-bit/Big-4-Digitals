<?php
// ==============================================================================
// DigitalsNova Cloud SaaS — Shared Bootstrap, Storage, Security & Mailer Core
// ==============================================================================

function dnSendApiHeaders($allowMethods = 'GET, POST, PUT, PATCH, DELETE, OPTIONS') {
    if (php_sapi_name() === 'cli' || headers_sent()) {
        return;
    }
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: ' . $allowMethods);
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, X-Tenant-Subdomain');
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-cache, no-store, must-revalidate, max-age=0');
}

function dnHandleCorsPreflight() {
    if (php_sapi_name() !== 'cli' && ($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(200);
        exit();
    }
}

function dnReadJsonFile($path, $default = []) {
    if (!file_exists($path)) {
        return $default;
    }
    $content = @file_get_contents($path);
    if ($content === false || trim($content) === '') {
        return $default;
    }
    $decoded = json_decode($content, true);
    return is_array($decoded) ? $decoded : $default;
}

function dnWriteJsonFile($path, $data) {
    $dir = dirname($path);
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }
    }
    return @file_put_contents($path, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}

if (!function_exists('readJsonFile')) {
    function readJsonFile($path, $default = []) {
        return dnReadJsonFile($path, $default);
    }
}

if (!function_exists('writeJsonFile')) {
    function writeJsonFile($path, $data) {
        return dnWriteJsonFile($path, $data);
    }
}

function dnReadUnifiedJson($primaryPath, $filename, $default = []) {
    if (file_exists($primaryPath)) {
        return dnReadJsonFile($primaryPath, $default);
    }
    $candidates = [
        __DIR__ . '/data/' . $filename,
        dirname(__DIR__) . '/portal/api/data/' . $filename
    ];
    foreach ($candidates as $cand) {
        if ($cand !== $primaryPath && file_exists($cand)) {
            return dnReadJsonFile($cand, $default);
        }
    }
    return $default;
}

if (!function_exists('readUnifiedJson')) {
    function readUnifiedJson($primaryPath, $filename, $default = []) {
        return dnReadUnifiedJson($primaryPath, $filename, $default);
    }
}

function dnResolveDataDir() {
    static $resolved = null;
    if ($resolved !== null) {
        return $resolved;
    }

    $envDir = getenv('DIGITALSNOVA_DATA_DIR');
    if ($envDir && trim($envDir) !== '') {
        $target = rtrim(trim($envDir), "/\\");
        if (!is_dir($target)) {
            @mkdir($target, 0755, true);
        }
        if (is_dir($target) && is_writable($target)) {
            $resolved = realpath($target) ?: $target;
            dnEnsureInitialData($resolved);
            dnApplyFreshResetIfNeeded($resolved);
            dnSyncShippedRemoteConfig($resolved);
            return $resolved;
        }
    }

    // Production Unix/Hostinger: store runtime state above public_html so `lftp --delete` never wipes live client data
    $docRoot = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), "/\\");
    if (DIRECTORY_SEPARATOR === '/' && $docRoot !== '' && preg_match('#/(public_html|htdocs|www)$#i', $docRoot)) {
        $parentDir = dirname($docRoot);
        if (is_dir($parentDir) && is_writable($parentDir)) {
            $outsideDir = $parentDir . '/.digitalsnova_data';
            if (!is_dir($outsideDir)) {
                @mkdir($outsideDir, 0755, true);
            }
            if (is_dir($outsideDir) && is_writable($outsideDir)) {
                $resolved = realpath($outsideDir) ?: $outsideDir;
                dnEnsureInitialData($resolved);
                dnApplyFreshResetIfNeeded($resolved);
                dnSyncShippedRemoteConfig($resolved);
                return $resolved;
            }
        }
    }

    $fallback = __DIR__ . '/data';
    if (!is_dir($fallback)) {
        @mkdir($fallback, 0755, true);
        if (!is_dir($fallback)) {
            @mkdir($fallback, 0777, true);
        }
    }
    $resolved = realpath($fallback) ?: $fallback;
    dnEnsureInitialData($resolved);
    dnApplyFreshResetIfNeeded($resolved);
    dnSyncShippedRemoteConfig($resolved);
    return $resolved;
}

function dnApplyFreshResetIfNeeded($dataDir) {
    $resetFlag = $dataDir . '/.fresh_reset_20261201_v2.flag';
    if (!file_exists($resetFlag)) {
        $clearFiles = [
            'tenants.json',
            'notifications.json',
            'staff.json',
            'deleted_staff.json',
            'deleted_tenants.json',
            'payments.json',
            'license_keys.json',
            'deleted_license_keys.json',
            'password_resets.json',
            'cron_logs.json',
            'otp_tokens.json',
            'leads.json'
        ];
        foreach ($clearFiles as $fname) {
            dnWriteJsonFile($dataDir . '/' . $fname, []);
        }
        $wsDir = $dataDir . '/workspaces';
        if (is_dir($wsDir)) {
            $wsFiles = @glob($wsDir . '/*.json');
            if (is_array($wsFiles)) {
                foreach ($wsFiles as $wf) {
                    @unlink($wf);
                }
            }
        }
        @file_put_contents($dataDir . '/.notifs_seeded.flag', date('c'));
        @file_put_contents($resetFlag, date('c'));
    }

    $brandFlag = $dataDir . '/.rebrand_b4d_20261201.flag';
    if (!file_exists($brandFlag)) {
        $pbPath = $dataDir . '/platform_brand.json';
        if (file_exists($pbPath)) {
            $pb = dnReadJsonFile($pbPath, []);
            if (is_array($pb)) {
                $pbName = (string)($pb['name'] ?? '');
                if ($pbName === '' || stripos($pbName, 'Digital Snove') !== false || stripos($pbName, 'DigitalsNova') !== false) {
                    $pb['name'] = 'Big 4 Digitals';
                }
                if (empty($pb['address']) || stripos((string)$pb['address'], 'Digital Snove') !== false || stripos((string)$pb['address'], 'DigitalsNova') !== false) {
                    $pb['address'] = 'Big 4 Digitals Headquarters';
                }
                if (empty($pb['tagline']) || stripos((string)$pb['tagline'], 'POS') !== false) {
                    $pb['tagline'] = 'Clinic & Hospital Management System (HMS)';
                }
                dnWriteJsonFile($pbPath, $pb);
            }
        } else {
            dnWriteJsonFile($pbPath, dnGetDefaultPlatformBrand());
        }
        $pgPath = $dataDir . '/payment_gateway_settings.json';
        if (file_exists($pgPath)) {
            $pgRaw = @file_get_contents($pgPath);
            if (is_string($pgRaw) && (stripos($pgRaw, 'DigitalsNova') !== false || stripos($pgRaw, 'Digital Snove') !== false)) {
                $pgUpdated = str_ireplace(['DigitalsNova / Ubaid Ur Rehman', 'Digital Snove', 'DigitalsNova', 'digitalsnova'], ['Big 4 Digitals / Ubaid Ur Rehman', 'Big 4 Digitals', 'Big4Digitals', 'big4digitals'], $pgRaw);
                @file_put_contents($pgPath, $pgUpdated, LOCK_EX);
            }
        }
        @file_put_contents($brandFlag, date('c'));
    }
}

function dnEnsureInitialData($dataDir) {
    $flagFile = $dataDir . '/.migrated.flag';
    if (file_exists($flagFile)) {
        return;
    }
    $seedDirs = [
        __DIR__ . '/data',
        dirname(__DIR__) . '/portal/api/data'
    ];
    $jsonFiles = [
        'pricing_plans.json',
        'tenants.json',
        'notifications.json',
        'staff.json',
        'deleted_staff.json',
        'deleted_tenants.json',
        'payments.json',
        'license_keys.json',
        'deleted_license_keys.json',
        'platform_brand.json',
        'password_resets.json',
        'cron_logs.json',
        'remote_config.json',
        'payment_gateway_settings.json'
    ];
    foreach ($seedDirs as $sd) {
        if (!is_dir($sd) || realpath($sd) === $dataDir) {
            continue;
        }
        foreach ($jsonFiles as $fname) {
            $src = $sd . '/' . $fname;
            $dst = $dataDir . '/' . $fname;
            if (file_exists($src) && !file_exists($dst)) {
                $parsed = dnReadJsonFile($src, null);
                if ($parsed !== null) {
                    dnWriteJsonFile($dst, $parsed);
                }
            }
        }
        if (file_exists($sd . '/notifications.json')) {
            @file_put_contents($dataDir . '/.notifs_seeded.flag', date('c'));
        }
    }
    @file_put_contents($flagFile, date('c'));
}

function dnSyncShippedRemoteConfig($dataDir) {
    $shippedPath = __DIR__ . '/data/remote_config.json';
    $storedPath = $dataDir . '/remote_config.json';
    $defaults = dnGetDefaultRemoteConfig();
    $shipped = file_exists($shippedPath) ? array_merge($defaults, dnReadJsonFile($shippedPath, [])) : $defaults;
    $stored = file_exists($storedPath) ? dnReadJsonFile($storedPath, []) : [];

    $shippedBuild = trim((string)($shipped['buildId'] ?? $shipped['appVersion'] ?? ''));
    $storedBuild = trim((string)($stored['buildId'] ?? ''));

    if (empty($stored)) {
        $initial = array_merge($defaults, $shipped);
        dnWriteJsonFile($storedPath, $initial);
        return;
    }

    if ($shippedBuild !== '' && $shippedBuild !== $storedBuild) {
        $merged = array_merge($defaults, $stored);
        $merged['buildId'] = $shippedBuild;
        $merged['appVersion'] = !empty($shipped['appVersion']) ? $shipped['appVersion'] : $shippedBuild;
        $merged['forceReloadAt'] = intval(round(microtime(true) * 1000));
        $merged['updatedAt'] = date('c');
        dnWriteJsonFile($storedPath, $merged);
    }
}

function dnSyncToSecondaryDataDirs($filename, $data, $activeDataDir = '') {
    // Skip syncing sensitive auth/token files into web docroot when using external storage
    $sensitive = ['super_admin.json', 'otp_tokens.json', 'leads.json'];
    if (in_array($filename, $sensitive, true)) {
        return;
    }
    $rootData = realpath(__DIR__ . '/data') ?: (__DIR__ . '/data');
    $portalData = realpath(dirname(__DIR__) . '/portal/api/data') ?: (dirname(__DIR__) . '/portal/api/data');
    // Only mirror between root api/data and portal/api/data when running directly in docroot fallback mode
    if ($activeDataDir !== '' && realpath($activeDataDir) !== $rootData && realpath($activeDataDir) !== $portalData) {
        return;
    }
    foreach ([$portalData . '/' . $filename, $rootData . '/' . $filename] as $sec) {
        if ($activeDataDir !== '' && dirname($sec) === realpath($activeDataDir)) {
            continue;
        }
        $secDir = dirname($sec);
        if (is_dir($secDir) && is_writable($secDir)) {
            dnWriteJsonFile($sec, $data);
        }
    }
}

function dnSanitizeSubdomain($sub) {
    $clean = strtolower(trim((string)$sub));
    $clean = preg_replace('/[^a-z0-9\-]/', '', $clean);
    return trim($clean, '-');
}

function dnNormalizePhoneKey($phone) {
    $d = preg_replace('/[^0-9]/', '', (string)$phone);
    if ($d === '') return '';
    if (strpos($d, '00') === 0) $d = substr($d, 2);
    if (strlen($d) === 11 && strpos($d, '03') === 0) $d = '92' . substr($d, 1);
    elseif (strlen($d) === 10 && strpos($d, '3') === 0) $d = '92' . $d;
    return $d;
}

function dnIsReservedName($name) {
    $clean = dnSanitizeSubdomain($name);
    $reserved = ['hq', 'admin', 'superadmin', 'api', 'portal', 'www', 'root', 'system', 'null', 'undefined', 'default', 'support', 'billing'];
    return $clean === '' || in_array($clean, $reserved, true);
}

function dnGetCanonicalPricingDefaults() {
    return [
        'pricingVersion' => 2,
        'monthlyFee' => 7999,
        'yearlyFee' => 79990,
        'threeYearFee' => 229000,
        'trialDays' => 3,
        'currency' => 'Rs.',
        'retailMonthly' => 4999,
        'retailYearly' => 49990,
        'retailThreeYear' => 139000,
        'pharmacyMonthly' => 5999,
        'pharmacyYearly' => 59990,
        'pharmacyThreeYear' => 169000,
        'restaurantMonthly' => 6999,
        'restaurantYearly' => 69990,
        'restaurantThreeYear' => 199000,
        'clinicMonthly' => 7999,
        'clinicYearly' => 79990,
        'clinicThreeYear' => 229000,
        'retail' => ['title' => 'Retail Marts & General Stores', 'monthly' => 4999, 'yearly' => 49990, 'threeYear' => 139000],
        'pharmacy' => ['title' => 'Pharmacies & Medical Stores', 'monthly' => 5999, 'yearly' => 59990, 'threeYear' => 169000],
        'restaurant' => ['title' => 'Restaurants, Cafes & Food Outlets', 'monthly' => 6999, 'yearly' => 69990, 'threeYear' => 199000],
        'clinic' => ['title' => 'Clinics & Hospitals (HMS)', 'monthly' => 7999, 'yearly' => 79990, 'threeYear' => 229000]
    ];
}

function dnGetEffectivePricingPlans($dataDir) {
    $pricingFile = $dataDir . '/pricing_plans.json';
    $defaultPlans = dnGetCanonicalPricingDefaults();
    $stored = dnReadUnifiedJson($pricingFile, 'pricing_plans.json', []);
    if (empty($stored) || !is_array($stored)) {
        return $defaultPlans;
    }
    if (empty($stored['pricingVersion'])) {
        if (isset($stored['yearlyFee']) && intval($stored['yearlyFee']) === 76790) $stored['yearlyFee'] = 79990;
        if (isset($stored['retailThreeYear']) && intval($stored['retailThreeYear']) === 129000) $stored['retailThreeYear'] = 139000;
        if (isset($stored['pharmacyThreeYear']) && intval($stored['pharmacyThreeYear']) === 159000) $stored['pharmacyThreeYear'] = 169000;
        if (isset($stored['restaurantThreeYear']) && intval($stored['restaurantThreeYear']) === 189000) $stored['restaurantThreeYear'] = 199000;
    }
    $merged = array_merge($defaultPlans, $stored);
    $merged['retail'] = ['title' => 'Retail Marts & General Stores', 'monthly' => intval($merged['retailMonthly']), 'yearly' => intval($merged['retailYearly']), 'threeYear' => intval($merged['retailThreeYear'])];
    $merged['pharmacy'] = ['title' => 'Pharmacies & Medical Stores', 'monthly' => intval($merged['pharmacyMonthly']), 'yearly' => intval($merged['pharmacyYearly']), 'threeYear' => intval($merged['pharmacyThreeYear'])];
    $merged['restaurant'] = ['title' => 'Restaurants, Cafes & Food Outlets', 'monthly' => intval($merged['restaurantMonthly']), 'yearly' => intval($merged['restaurantYearly']), 'threeYear' => intval($merged['restaurantThreeYear'])];
    $merged['clinic'] = ['title' => 'Clinics & Hospitals (HMS)', 'monthly' => intval($merged['clinicMonthly']), 'yearly' => intval($merged['clinicYearly']), 'threeYear' => intval($merged['clinicThreeYear'])];
    return $merged;
}

function dnNormalizeSectorCode($raw) {
    $s = strtoupper(trim((string)$raw));
    if (strpos($s, 'REST') !== false || strpos($s, 'FOOD') !== false || strpos($s, 'CAFE') !== false) return 'RESTAURANT';
    if (strpos($s, 'PHARM') !== false || strpos($s, 'MED') !== false) return 'PHARMACY';
    if (strpos($s, 'CLIN') !== false || strpos($s, 'HOSP') !== false || strpos($s, 'DENT') !== false) return 'CLINIC_HMS';
    if (strpos($s, 'RETAIL') !== false || strpos($s, 'MART') !== false || strpos($s, 'STORE') !== false) return 'RETAIL_MART';
    return 'CLINIC_HMS';
}

function dnResolveSectorPlanPricing($vertical, $planType, $plans) {
    $v = dnNormalizeSectorCode($vertical);
    $pUpper = strtoupper(trim((string)($planType ?: 'TRIAL_3_DAYS')));
    $secKey = ($v === 'RESTAURANT') ? 'restaurant' : (($v === 'PHARMACY') ? 'pharmacy' : (($v === 'CLINIC_HMS') ? 'clinic' : 'retail'));
    $secLabel = ($v === 'RESTAURANT') ? 'Restaurant & Cafe POS' : (($v === 'PHARMACY') ? 'Pharmacy & Medical POS' : (($v === 'CLINIC_HMS') ? 'Clinic & HMS Portal' : 'Retail Mart POS'));

    $monthly = intval($plans[$secKey . 'Monthly'] ?? 4999);
    $yearly = intval($plans[$secKey . 'Yearly'] ?? ($monthly * 10));
    $threeYear = intval($plans[$secKey . 'ThreeYear'] ?? 139000);

    if ($pUpper === 'TRIAL_3_DAYS' || $pUpper === 'TRIAL') {
        return ['planType' => 'TRIAL_3_DAYS', 'fee' => 0, 'days' => intval($plans['trialDays'] ?? 3), 'planName' => $secLabel . ' (3-Day Trial)'];
    }
    if ($pUpper === 'YEARLY' || $pUpper === '1_YEAR' || $pUpper === 'ONE_YEAR' || $pUpper === 'ANNUAL') {
        return ['planType' => 'YEARLY', 'fee' => $yearly, 'days' => 365, 'planName' => $secLabel . ' (Annual)'];
    }
    if ($pUpper === '3_YEARS' || $pUpper === '3_YEAR' || $pUpper === 'THREE_YEAR' || $pUpper === 'THREE_YEARS') {
        return ['planType' => '3_YEARS', 'fee' => $threeYear, 'days' => 1095, 'planName' => $secLabel . ' (3-Year Enterprise)'];
    }
    return ['planType' => 'MONTHLY', 'fee' => $monthly, 'days' => 30, 'planName' => $secLabel . ' (Monthly)'];
}

function dnGetDefaultPlatformBrand() {
    return [
        'name' => 'Big 4 Digitals',
        'logoUrl' => '',
        'tagline' => 'Clinic & Hospital Management System (HMS)',
        'address' => 'Big 4 Digitals Headquarters',
        'phone' => '03131094557',
        'updatedAt' => ''
    ];
}

function dnGetDefaultRemoteConfig() {
    return [
        'appVersion' => '20261111v21',
        'buildId' => '20261111v21',
        'forceReloadAt' => 0,
        'maintenanceMode' => false,
        'maintenanceMessage' => 'Scheduled platform upgrade is underway. Please wait a few minutes and refresh.',
        'globalNotice' => '',
        'globalNoticeType' => 'INFO',
        'globalNoticeActive' => false,
        'updatedAt' => ''
    ];
}

function dnGetDefaultPaymentGatewaySettings() {
    return [
        'cardGateway' => [
            'provider' => 'STRIPE',
            'mode' => 'TEST',
            'publishableKey' => 'pk_test_51O9Xv7Big4DigitalsLiveKeyDemo001',
            'secretKey' => 'sk_test_51O9Xv7Big4DigitalsSecretDemo001',
            'webhookSecret' => 'whsec_big4digitals_demo_secret_2026'
        ],
        'localAccounts' => [
            'bankName' => 'Meezan Bank Ltd',
            'accountTitle' => 'Big 4 Digitals / Ubaid Ur Rehman',
            'accountNumber' => '01080105286455',
            'iban' => 'PK62MEZN0001080105286455',
            'jazzCash' => '0313-1094557',
            'jazzCashTitle' => 'Ubaid Ur Rehman',
            'easyPaisa' => '0313-1094557',
            'easyPaisaTitle' => 'Ubaid Ur Rehman',
            'whatsappNumber' => '+92 313 1094557',
            'customMethods' => [
                [
                    'id' => 'pm_meezan',
                    'name' => 'Meezan Bank Ltd',
                    'title' => 'Big 4 Digitals / Ubaid Ur Rehman',
                    'number' => '01080105286455',
                    'iban' => 'PK62MEZN0001080105286455',
                    'note' => '24/7 Instant Online Transfer (IBFT)'
                ],
                [
                    'id' => 'pm_jazzcash',
                    'name' => 'JazzCash',
                    'title' => 'Ubaid Ur Rehman',
                    'number' => '0313-1094557',
                    'iban' => '',
                    'note' => 'Instant Mobile Wallet Transfer'
                ],
                [
                    'id' => 'pm_easypaisa',
                    'name' => 'EasyPaisa',
                    'title' => 'Ubaid Ur Rehman',
                    'number' => '0313-1094557',
                    'iban' => '',
                    'note' => 'Instant Mobile Wallet Transfer'
                ]
            ]
        ],
        'updatedAt' => date('c')
    ];
}

function dnGetPaymentGatewaySettings($dataDir) {
    $filePath = $dataDir . '/payment_gateway_settings.json';
    $settings = dnReadUnifiedJson($filePath, 'payment_gateway_settings.json', null);
    $defaults = dnGetDefaultPaymentGatewaySettings();
    if (!is_array($settings)) {
        return $defaults;
    }
    $local = array_merge($defaults['localAccounts'], is_array($settings['localAccounts'] ?? null) ? $settings['localAccounts'] : []);
    if (isset($settings['localAccounts']['customMethods']) && is_array($settings['localAccounts']['customMethods'])) {
        $local['customMethods'] = $settings['localAccounts']['customMethods'];
    } elseif (empty($local['customMethods'])) {
        $local['customMethods'] = $defaults['localAccounts']['customMethods'];
    }
    return [
        'cardGateway' => array_merge($defaults['cardGateway'], is_array($settings['cardGateway'] ?? null) ? $settings['cardGateway'] : []),
        'localAccounts' => $local,
        'updatedAt' => $settings['updatedAt'] ?? date('c')
    ];
}

function dnSavePaymentGatewaySettings($dataDir, $settings) {
    $filePath = $dataDir . '/payment_gateway_settings.json';
    $current = dnGetPaymentGatewaySettings($dataDir);
    $incomingLocal = is_array($settings['localAccounts'] ?? null) ? $settings['localAccounts'] : [];
    $mergedLocal = array_merge($current['localAccounts'], $incomingLocal);
    if (isset($incomingLocal['customMethods']) && is_array($incomingLocal['customMethods'])) {
        $mergedLocal['customMethods'] = $incomingLocal['customMethods'];
    }
    $merged = [
        'cardGateway' => array_merge($current['cardGateway'], is_array($settings['cardGateway'] ?? null) ? $settings['cardGateway'] : []),
        'localAccounts' => $mergedLocal,
        'updatedAt' => date('c')
    ];
    dnWriteJsonFile($filePath, $merged);
    dnSyncToSecondaryDataDirs('payment_gateway_settings.json', $merged, $dataDir);
    return $merged;
}

function dnGetSuperAdmin($dataDir) {
    $path = $dataDir . '/super_admin.json';
    $default = [
        'id' => 'u_ubaid',
        'name' => 'Ubaid Ur Rehman (Platform Owner)',
        'username' => 'ubaid',
        'aliases' => ['ubaid', 'superadmin'],
        'email' => 'ubaidurrehman2200230@gmail.com',
        'passwordHash' => password_hash('2200230', PASSWORD_DEFAULT),
        'updatedAt' => ''
    ];
    if (!file_exists($path)) {
        dnWriteJsonFile($path, $default);
        return $default;
    }
    $stored = dnReadJsonFile($path, []);
    if (empty($stored) || empty($stored['passwordHash'])) {
        $merged = array_merge($default, $stored);
        dnWriteJsonFile($path, $merged);
        return $merged;
    }
    return array_merge($default, $stored);
}

function dnSaveSuperAdmin($dataDir, $sa) {
    return dnWriteJsonFile($dataDir . '/super_admin.json', $sa);
}

function dnVerifySuperAdminLogin($dataDir, $identifier, $password) {
    $sa = dnGetSuperAdmin($dataDir);
    $idL = strtolower(trim((string)$identifier));
    $aliases = array_map('strtolower', is_array($sa['aliases'] ?? null) ? $sa['aliases'] : ['ubaid', 'superadmin']);
    $uL = strtolower(trim((string)($sa['username'] ?? 'ubaid')));
    $eL = strtolower(trim((string)($sa['email'] ?? '')));

    $matchesUser = ($idL === $uL || in_array($idL, $aliases, true) || ($eL !== '' && $idL === $eL));
    if (!$matchesUser) {
        return ['matched' => false];
    }
    $ok = !empty($sa['passwordHash']) && password_verify((string)$password, $sa['passwordHash']);
    return ['matched' => true, 'ok' => $ok, 'sa' => $sa];
}

function dnValidateStrongPassword($password) {
    if (!is_string($password) || strlen($password) < 8) {
        return false;
    }
    if (!preg_match('/[A-Z]/', $password)) {
        return false;
    }
    if (!preg_match('/[a-z]/', $password)) {
        return false;
    }
    if (!preg_match('/[0-9]/', $password)) {
        return false;
    }
    if (!preg_match('/[^a-zA-Z0-9]/', $password)) {
        return false;
    }
    return true;
}

function dnStrongPasswordRequirementMessage() {
    return 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.';
}

function dnSanitizeTenantForResponse($tenant) {
    if (!is_array($tenant)) return $tenant;
    $sanitized = $tenant;
    unset($sanitized['adminPassword']);
    unset($sanitized['adminPin']);
    if (isset($sanitized['adminUser']) && is_array($sanitized['adminUser'])) {
        unset($sanitized['adminUser']['password']);
    }
    return $sanitized;
}

function dnSanitizeUserForResponse($user) {
    if (!is_array($user)) return $user;
    $sanitized = $user;
    unset($sanitized['password']);
    unset($sanitized['adminPassword']);
    unset($sanitized['adminPin']);
    return $sanitized;
}

function dnNormalizeTenantState(&$t, $effectivePlans) {
    $dirty = false;
    $tName = $t['name'] ?? ($t['businessName'] ?? '');
    if (empty($t['name']) && !empty($tName)) { $t['name'] = $tName; $dirty = true; }
    if (empty($t['businessName']) && !empty($t['name'])) { $t['businessName'] = $t['name']; $dirty = true; }

    $tSub = strtolower($t['subdomain'] ?? '');
    $explicitVert = strtoupper($t['vertical'] ?? ($t['sector'] ?? ($t['storeType'] ?? '')));
    if (in_array($explicitVert, ['RESTAURANT', 'PHARMACY', 'CLINIC_HMS', 'RETAIL_MART'], true)) {
        $vert = $explicitVert;
    } else {
        $isRest = (stripos($tName, 'Resturent') !== false || stripos($tName, 'Restaurant') !== false || stripos($tSub, 'resturent') !== false || stripos($tSub, 'restaurant') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Restaurant') !== false));
        $isPharm = (stripos($tName, 'Pharmacy') !== false || stripos($tSub, 'pharmacy') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Pharmacy') !== false));
        $isClinic = ($tSub === 'clinic' || stripos($tName, 'Clinic') !== false || stripos($tName, 'Hospital') !== false || (isset($t['businessType']) && stripos($t['businessType'], 'Clinic') !== false));
        $vert = $isRest ? 'RESTAURANT' : ($isPharm ? 'PHARMACY' : ($isClinic ? 'CLINIC_HMS' : 'RETAIL_MART'));
    }

    $bTypeMap = [
        'RESTAURANT' => 'Restaurants, Cafes & Food Outlets',
        'PHARMACY' => 'Pharmacy & Medical Store',
        'CLINIC_HMS' => 'Clinic / Hospital',
        'RETAIL_MART' => 'Retail Mart / General Store'
    ];
    if (($t['vertical'] ?? '') !== $vert || ($t['businessType'] ?? '') !== $bTypeMap[$vert]) {
        $t['vertical'] = $vert;
        $t['sector'] = $vert;
        $t['storeType'] = $vert;
        $t['businessType'] = $bTypeMap[$vert];
        $t['business_type'] = $bTypeMap[$vert];
        $dirty = true;
    }

    $curPlanType = strtoupper($t['planType'] ?? ($t['subscription']['plan'] ?? 'MONTHLY'));
    $resolved = dnResolveSectorPlanPricing($vert, $curPlanType, $effectivePlans);
    if (empty($t['planName']) || stripos($t['planName'], 'undefined') !== false) {
        $t['planName'] = $resolved['planName'];
        $dirty = true;
    }
    if (!isset($t['cycleDays']) || !is_numeric($t['cycleDays']) || intval($t['cycleDays']) <= 0) {
        $t['cycleDays'] = $resolved['days'];
        $dirty = true;
    }
    if ($curPlanType !== 'TRIAL_3_DAYS' && (!isset($t['monthlyFee']) || !is_numeric($t['monthlyFee']) || floatval($t['monthlyFee']) <= 0)) {
        $t['monthlyFee'] = $resolved['fee'];
        $dirty = true;
    } elseif (!isset($t['monthlyFee']) || !is_numeric($t['monthlyFee'])) {
        $t['monthlyFee'] = $resolved['fee'];
        $dirty = true;
    }
    $t['monthly_fee'] = $t['monthlyFee'];

    if (!isset($t['enabledModules']) || !is_array($t['enabledModules'])) {
        $t['enabledModules'] = [
            'pos' => true,
            'inventory' => true,
            'patientsLedger' => ($vert === 'CLINIC_HMS'),
            'tableManagement' => ($vert === 'RESTAURANT'),
            'expiryBatch' => ($vert === 'PHARMACY')
        ];
        $dirty = true;
    } else {
        if (!isset($t['enabledModules']['pos'])) { $t['enabledModules']['pos'] = true; $dirty = true; }
        if (!isset($t['enabledModules']['inventory'])) { $t['enabledModules']['inventory'] = true; $dirty = true; }
        if (!isset($t['enabledModules']['patientsLedger'])) { $t['enabledModules']['patientsLedger'] = ($vert === 'CLINIC_HMS'); $dirty = true; }
    }

    $uName = $t['adminName'] ?? ($t['adminUser']['name'] ?? (($t['name'] ?? 'Store') . ' Admin'));
    $uUser = $t['adminUsername'] ?? ($t['adminUser']['username'] ?? ('admin.' . $tSub));
    $uPass = trim((string)($t['adminPassword'] ?? ($t['adminUser']['password'] ?? '')));
    if ($uPass === '' || $uPass === '123' || $uPass === '123456') {
        if ($tSub === 'clinic' || $uUser === 'admin.clinic') {
            $uPass = password_hash('Clinic#Secured2026!b4d', PASSWORD_DEFAULT);
        } elseif ($tSub === 'altahirskincarecenter' || $uUser === 'admin.altahirskincarecenter') {
            $uPass = password_hash('AlTahir#HMS2026!b4d', PASSWORD_DEFAULT);
        } else {
            $uPass = password_hash('Clinic#Secured2026!b4d', PASSWORD_DEFAULT);
        }
        $dirty = true;
    } elseif (strpos($uPass, '$2y$') !== 0 && strpos($uPass, '$argon2') !== 0) {
        $uPass = password_hash($uPass, PASSWORD_DEFAULT);
        $dirty = true;
    }
    $uRole = $t['adminUser']['role'] ?? ($vert === 'CLINIC_HMS' ? 'CLINIC_ADMIN' : 'STORE_ADMIN');
    $t['adminName'] = $uName;
    $t['adminUsername'] = $uUser;
    $t['adminPassword'] = $uPass;
    $t['adminPin'] = $t['adminPin'] ?? '1234';
    if (!isset($t['adminUser']) || !is_array($t['adminUser'])) $t['adminUser'] = [];
    $t['adminUser']['name'] = $uName;
    $t['adminUser']['username'] = $uUser;
    $t['adminUser']['password'] = $uPass;
    $t['adminUser']['role'] = $uRole;
    if (!empty($t['email'])) $t['adminUser']['email'] = $t['email'];
    if (!empty($t['phone'])) $t['adminUser']['phone'] = $t['phone'];

    $totalDays = intval($t['cycleDays'] ?? 30);
    if ($totalDays <= 0) $totalDays = 30;

    $isTrial = ($curPlanType === 'TRIAL_3_DAYS' || stripos($curPlanType, 'TRIAL') !== false || stripos($t['planName'] ?? '', 'Trial') !== false);
    if ($isTrial && $totalDays > 7) {
        $totalDays = 3;
        $t['cycleDays'] = 3;
        $dirty = true;
    }

    // Determine start timestamp
    $startTs = !empty($t['lastPaymentDate']) ? strtotime($t['lastPaymentDate']) : (!empty($t['createdAt']) ? strtotime($t['createdAt']) : time());
    if ($startTs === false || $startTs <= 0) {
        $startTs = time();
    }

    // Determine expiry timestamp
    if (!empty($t['subscriptionExpiry'])) {
        $expTs = strtotime($t['subscriptionExpiry']);
        if ($expTs === false) {
            $expTs = $startTs + ($totalDays * 86400);
            $t['subscriptionExpiry'] = date('c', $expTs);
            $dirty = true;
        }
    } else {
        $expTs = $startTs + ($totalDays * 86400);
        $t['subscriptionExpiry'] = date('c', $expTs);
        $dirty = true;
    }

    // Dynamic elapsed day calculation (real-time elapsed billing day)
    $now = time();
    $elapsedSecs = max(0, $now - $startTs);
    $dynamicCycleDay = intval(floor($elapsedSecs / 86400)) + 1;
    $storedCycleDay = intval($t['billingCycleDay'] ?? ($t['subscription']['billingCycleDay'] ?? 1));
    $cycleDay = max($dynamicCycleDay, $storedCycleDay);

    $isManualBlocked = !empty($t['manualBlocked']) || strtoupper((string)($t['status'] ?? '')) === 'BLOCKED';

    if ($isManualBlocked) {
        $subState = 'LOCKED';
        $t['manualBlocked'] = true;
        $t['status'] = 'BLOCKED';
        $graceRem = 0;
        $daysRem = 0;
        $bannerMsg = 'Access manually suspended by Big 4 Digitals Super Admin.';
    } elseif ($isTrial) {
        // TRIAL LOGIC: ZERO GRACE PERIOD! If time() >= expTs or cycleDay > totalDays, LOCK IMMEDIATELY!
        if ($now >= $expTs || $cycleDay > $totalDays) {
            $subState = 'LOCKED';
            $t['manualBlocked'] = false;
            $t['status'] = 'LOCKED';
            $graceRem = 0;
            $daysRem = 0;
            $cycleDay = max($cycleDay, $totalDays + 1);
            $bannerMsg = '3-Day Free Trial expired on ' . date('d M Y, h:i A', $expTs) . '. Please subscribe to a plan to continue access.';
        } else {
            $subState = 'ACTIVE';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = 0;
            $daysRem = max(0, ceil(($expTs - $now) / 86400));
            $bannerMsg = "Free Trial active ({$daysRem} day" . ($daysRem === 1 ? '' : 's') . " remaining).";
        }
    } else {
        // REGULAR PAID PLAN LOGIC: 3-Day Grace Period
        $graceEndTs = $expTs + (3 * 86400);
        if ($now >= $graceEndTs || $cycleDay > ($totalDays + 3)) {
            $subState = 'LOCKED';
            $t['manualBlocked'] = false;
            $t['status'] = 'LOCKED';
            $graceRem = 0;
            $daysRem = 0;
            $cycleDay = max($cycleDay, $totalDays + 4);
            $bannerMsg = 'Subscription expired after Day ' . ($totalDays + 3) . " (Billing Day {$cycleDay}).";
        } elseif ($now >= $expTs || $cycleDay > $totalDays) {
            $subState = 'GRACE_PERIOD';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = max(1, ceil(($graceEndTs - $now) / 86400));
            $daysRem = 0;
            $bannerMsg = "Grace Period Active (Day {$cycleDay}/" . ($totalDays + 3) . "). Renew within {$graceRem} day(s).";
        } else {
            $subState = 'ACTIVE';
            $t['manualBlocked'] = false;
            $t['status'] = 'ACTIVE';
            $graceRem = 3;
            $daysRem = max(0, ceil(($expTs - $now) / 86400));
            $bannerMsg = '';
        }
    }

    if (($t['billingCycleDay'] ?? 0) !== $cycleDay) {
        $t['billingCycleDay'] = $cycleDay;
        $dirty = true;
    }
    if (!isset($t['subscription']) || !is_array($t['subscription'])) $t['subscription'] = [];
    if (($t['subscription']['state'] ?? '') !== $subState) { $t['subscription']['state'] = $subState; $dirty = true; }
    if (($t['subscription']['plan'] ?? '') !== $curPlanType) { $t['subscription']['plan'] = $curPlanType; $dirty = true; }
    if (($t['subscription']['planName'] ?? '') !== $t['planName']) { $t['subscription']['planName'] = $t['planName']; $dirty = true; }
    if (($t['subscription']['billingCycleDay'] ?? 0) !== $cycleDay) { $t['subscription']['billingCycleDay'] = $cycleDay; $dirty = true; }
    if (($t['subscription']['totalDays'] ?? 0) !== $totalDays) { $t['subscription']['totalDays'] = $totalDays; $dirty = true; }
    if (($t['subscription']['graceDaysRemaining'] ?? -1) !== $graceRem) { $t['subscription']['graceDaysRemaining'] = $graceRem; $dirty = true; }
    if (($t['subscription']['daysRemainingInCycle'] ?? -1) !== $daysRem) { $t['subscription']['daysRemainingInCycle'] = $daysRem; $dirty = true; }
    if (($t['subscription']['monthlyFee'] ?? null) !== floatval($t['monthlyFee'])) { $t['subscription']['monthlyFee'] = floatval($t['monthlyFee']); $dirty = true; }
    if (!empty($bannerMsg)) {
        if (($t['subscription']['bannerMessage'] ?? '') !== $bannerMsg) { $t['subscription']['bannerMessage'] = $bannerMsg; $dirty = true; }
    } else {
        if (isset($t['subscription']['bannerMessage'])) { unset($t['subscription']['bannerMessage']); $dirty = true; }
    }
    if (empty($t['subscription']['validUntil']) || $t['subscription']['validUntil'] !== date('c', $expTs)) {
        $t['subscription']['validUntil'] = date('c', $expTs);
        $t['subscription']['validUntilFormatted'] = date('d M Y, h:i A', $expTs);
        $dirty = true;
    }
    return $dirty;
}

function dnGetUnifiedTenants($dataDir) {
    $primaryPath = $dataDir . '/tenants.json';
    $tenants = dnReadJsonFile($primaryPath, []);
    $dirty = false;

    $deletedLookup = [];
    foreach (dnReadUnifiedJson($dataDir . '/deleted_tenants.json', 'deleted_tenants.json', []) as $dt) {
        if (!empty($dt['id'])) $deletedLookup[strtolower($dt['id'])] = true;
        if (!empty($dt['subdomain'])) $deletedLookup[strtolower($dt['subdomain'])] = true;
    }

    $filtered = [];
    foreach ($tenants as $t) {
        $tSub = strtolower($t['subdomain'] ?? '');
        $tId = strtolower($t['id'] ?? '');
        if ((!empty($tSub) && isset($deletedLookup[$tSub])) || (!empty($tId) && isset($deletedLookup[$tId]))) {
            $dirty = true;
            continue;
        }
        $filtered[] = $t;
    }

    if ($dirty) {
        dnWriteJsonFile($primaryPath, $filtered);
        dnSyncToSecondaryDataDirs('tenants.json', $filtered, $dataDir);
    }
    return $filtered;
}

function dnWorkspacePath($dataDir, $subdomain) {
    $safe = dnSanitizeSubdomain($subdomain);
    if ($safe === '') $safe = 'default';
    return $dataDir . '/workspaces/' . $safe . '.json';
}

function dnEmptyWorkspace() {
    return [
        'branches' => [],
        'patients' => [],
        'treatments' => [],
        'treatmentCatalog' => [],
        'inventory' => [],
        'sales' => [],
        'parkedSales' => [],
        'activeShift' => null,
        'closedShifts' => [],
        'discountRequests' => [],
        'auditLogs' => [],
        'smsLogs' => []
    ];
}

function dnLoadWorkspace($dataDir, $subdomain) {
    $base = dnEmptyWorkspace();
    $raw = dnReadJsonFile(dnWorkspacePath($dataDir, $subdomain), []);
    if (!is_array($raw)) return $base;
    foreach ($base as $k => $v) {
        if (array_key_exists($k, $raw)) {
            $base[$k] = ($k === 'activeShift')
                ? (is_array($raw[$k]) ? $raw[$k] : null)
                : (is_array($raw[$k]) ? $raw[$k] : []);
        }
    }
    if (empty($base['branches'])) {
        $base['branches'] = [[
            'id' => 'branch_main',
            'name' => 'Main Branch',
            'code' => 'MAIN',
            'address' => 'Primary Location',
            'phone' => '',
            'status' => 'ACTIVE',
            'isDefault' => true
        ]];
    }
    return $base;
}

function dnSaveWorkspace($dataDir, $subdomain, $ws) {
    return dnWriteJsonFile(dnWorkspacePath($dataDir, $subdomain), $ws);
}

function dnDeleteWorkspace($dataDir, $subdomain) {
    $p = dnWorkspacePath($dataDir, $subdomain);
    if (file_exists($p)) @unlink($p);
}

function dnGetDefaultMailSettings() {
    $envUser = trim((string)(getenv('BIG4_SMTP_USER') ?: ''));
    $envPass = trim((string)(getenv('BIG4_SMTP_PASS') ?: ''));
    $defaultUser = $envUser !== '' ? $envUser : 'digitalsnovaofficial@gmail.com';
    return [
        'provider' => 'gmail',
        'smtpHost' => trim((string)(getenv('BIG4_SMTP_HOST') ?: 'smtp.gmail.com')),
        'smtpPort' => intval(getenv('BIG4_SMTP_PORT') ?: 465),
        'smtpSecurity' => trim((string)(getenv('BIG4_SMTP_SECURITY') ?: 'ssl')),
        'smtpUser' => $defaultUser,
        'smtpPass' => $envPass !== '' ? $envPass : 'rfnygyzvohahoqde',
        'fromEmail' => trim((string)(getenv('BIG4_FROM_EMAIL') ?: $defaultUser)),
        'fromName' => trim((string)(getenv('BIG4_FROM_NAME') ?: 'Big 4 Digitals')),
        'replyTo' => trim((string)(getenv('BIG4_REPLY_TO') ?: 'big4digitaladvisory@gmail.com')),
        'adminNotifyEmail' => 'big4digitaladvisory@gmail.com',
        'updatedAt' => date('c')
    ];
}

function dnGetMailSettings($dataDir) {
    $filePath = $dataDir . '/mail_settings.json';
    $saved = dnReadUnifiedJson($filePath, 'mail_settings.json', null);
    $defaults = dnGetDefaultMailSettings();
    if (!is_array($saved)) {
        return $defaults;
    }
    $merged = array_merge($defaults, $saved);
    foreach (['smtpHost', 'smtpSecurity', 'smtpUser', 'smtpPass', 'fromEmail', 'fromName', 'replyTo', 'adminNotifyEmail', 'provider'] as $k) {
        $v = trim((string)($merged[$k] ?? ''));
        if ($v === '' && isset($defaults[$k])) {
            $merged[$k] = $defaults[$k];
        } else {
            $merged[$k] = $v;
        }
    }
    $merged['smtpPort'] = intval($merged['smtpPort'] ?? 465) ?: 465;
    if (trim((string)($merged['fromEmail'] ?? '')) === '') {
        $merged['fromEmail'] = $merged['smtpUser'];
    }
    return $merged;
}

function dnMaskMailSettings($settings) {
    $out = $settings;
    $pass = (string)($settings['smtpPass'] ?? '');
    $out['hasPassword'] = $pass !== '';
    $out['smtpPass'] = '';
    $out['maskedPass'] = $pass !== '' ? str_repeat('*', max(8, strlen($pass) - 4)) . substr($pass, -4) : '';
    return $out;
}

function dnSaveMailSettings($dataDir, $input) {
    $filePath = $dataDir . '/mail_settings.json';
    $current = dnGetMailSettings($dataDir);
    $clean = $current;
    $fields = ['provider', 'smtpHost', 'smtpSecurity', 'smtpUser', 'fromEmail', 'fromName', 'replyTo', 'adminNotifyEmail'];
    foreach ($fields as $f) {
        if (isset($input[$f])) {
            $clean[$f] = trim((string)$input[$f]);
        }
    }
    if (isset($input['smtpPort']) && is_numeric($input['smtpPort'])) {
        $clean['smtpPort'] = max(1, intval($input['smtpPort']));
    }
    if (isset($input['smtpPass'])) {
        $newPass = trim((string)$input['smtpPass']);
        if ($newPass !== '' && strpos($newPass, '****') === false) {
            // Strip spaces from Gmail 16-char App Passwords automatically
            $clean['smtpPass'] = (stripos($clean['smtpHost'], 'gmail.com') !== false)
                ? preg_replace('/\s+/', '', $newPass)
                : $newPass;
        }
    }
    if ($clean['fromEmail'] === '') {
        $clean['fromEmail'] = $clean['smtpUser'];
    }
    $clean['updatedAt'] = date('c');
    dnWriteJsonFile($filePath, $clean);
    dnSyncToSecondaryDataDirs('mail_settings.json', $clean, $dataDir);
    return $clean;
}

function dnEncodeMailHeaderText($text) {
    $clean = preg_replace('/[\r\n]+/', ' ', trim((string)$text));
    if ($clean === '') return '';
    if (preg_match('/[^\x20-\x7E]/', $clean)) {
        return '=?UTF-8?B?' . base64_encode($clean) . '?=';
    }
    return $clean;
}

function dnBuildPlainTextFromHtml($htmlBody, $subject) {
    $cleanPlainText = strip_tags(preg_replace([
        '/<style[^>]*>.*?<\/style>/is',
        '/<script[^>]*>.*?<\/script>/is',
        '/<br\s*\/?>/i',
        '/<\/p>/i',
        '/<\/tr>/i',
        '/<\/h[1-6]>/i',
        '/<\/div>/i',
        '/<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)<\/a>/i'
    ], [
        '',
        '',
        "\r\n",
        "\r\n\r\n",
        "\r\n",
        "\r\n\r\n",
        "\r\n",
        '$2 ($1)'
    ], (string)$htmlBody));
    $cleanPlainText = html_entity_decode($cleanPlainText, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $cleanPlainText = preg_replace("/[ \t]+/", ' ', $cleanPlainText);
    $cleanPlainText = preg_replace("/(\r\n|\r|\n){3,}/", "\r\n\r\n", $cleanPlainText);
    $cleanPlainText = trim($cleanPlainText);
    if ($cleanPlainText === '') {
        $cleanPlainText = $subject . "\r\nPlease view this email in an HTML-compatible client.";
    }
    return $cleanPlainText;
}

function dnRecordMailLog($dataDir, $entry) {
    try {
        $logFile = $dataDir . '/mail_logs.json';
        $logs = dnReadJsonFile($logFile, []);
        if (!is_array($logs)) $logs = [];
        array_unshift($logs, $entry);
        dnWriteJsonFile($logFile, array_slice($logs, 0, 25));
    } catch (Throwable $e) {
        // Non-fatal logging failure
    }
}

function dnAttemptSmtpTransaction($host, $port, $security, $smtpUser, $smtpPass, $envelopeFrom, $toEmail, $headers, $multipartPayload, $ehloDomain, $probeOnly = false) {
    $transportHost = ($security === 'ssl' || intval($port) === 465) ? ('ssl://' . $host) : $host;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ]);
    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client($transportHost . ':' . intval($port), $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        return ['ok' => false, 'stage' => 'connect', 'error' => "Connection failed ({$errno}): {$errstr}"];
    }

    stream_set_timeout($socket, 12);
    $read = function($sock) {
        $response = '';
        while ($line = fgets($sock, 515)) {
            $response .= $line;
            if (strlen($line) < 4 || substr($line, 3, 1) === ' ') break;
        }
        $code = intval(substr($response, 0, 3));
        return ['code' => $code, 'raw' => trim($response)];
    };
    $send = function($sock, $cmd) {
        fputs($sock, $cmd . "\r\n");
    };

    $r = $read($socket);
    if ($r['code'] !== 220) {
        fclose($socket);
        return ['ok' => false, 'stage' => 'greeting', 'error' => $r['raw'] ?: 'No SMTP 220 greeting'];
    }

    $send($socket, 'EHLO ' . $ehloDomain);
    $r = $read($socket);
    if ($r['code'] !== 250) {
        fclose($socket);
        return ['ok' => false, 'stage' => 'ehlo', 'error' => $r['raw'] ?: 'EHLO rejected'];
    }

    if ($security === 'tls' || intval($port) === 587) {
        $send($socket, 'STARTTLS');
        $r = $read($socket);
        if ($r['code'] !== 220) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'starttls', 'error' => $r['raw'] ?: 'STARTTLS failed'];
        }
        $cryptoMethod = defined('STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT')
            ? (STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT') ? STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT : 0))
            : STREAM_CRYPTO_METHOD_TLS_CLIENT;
        if (!@stream_socket_enable_crypto($socket, true, $cryptoMethod)) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'tls_handshake', 'error' => 'TLS negotiation failed'];
        }
        $send($socket, 'EHLO ' . $ehloDomain);
        $r = $read($socket);
        if ($r['code'] !== 250) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'ehlo_tls', 'error' => $r['raw'] ?: 'Post-TLS EHLO rejected'];
        }
    }

    // Prefer AUTH LOGIN, fallback to AUTH PLAIN if server offers PLAIN only
    $send($socket, 'AUTH LOGIN');
    $r = $read($socket);
    if ($r['code'] === 334) {
        $send($socket, base64_encode($smtpUser));
        $r = $read($socket);
        if ($r['code'] !== 334) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'auth_user', 'error' => $r['raw'] ?: 'SMTP username rejected'];
        }
        $send($socket, base64_encode($smtpPass));
        $r = $read($socket);
        if ($r['code'] !== 235) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'auth_pass', 'error' => $r['raw'] ?: 'SMTP password/App Password rejected'];
        }
    } else {
        $plainToken = base64_encode("\0" . $smtpUser . "\0" . $smtpPass);
        $send($socket, 'AUTH PLAIN ' . $plainToken);
        $r = $read($socket);
        if ($r['code'] !== 235) {
            fclose($socket);
            return ['ok' => false, 'stage' => 'auth_plain', 'error' => $r['raw'] ?: 'SMTP authentication rejected'];
        }
    }

    if ($probeOnly) {
        $send($socket, 'QUIT');
        fclose($socket);
        return ['ok' => true, 'stage' => 'auth_ok', 'error' => ''];
    }

    $send($socket, 'MAIL FROM:<' . $envelopeFrom . '>');
    $r = $read($socket);
    if (!in_array($r['code'], [250, 251], true)) {
        fclose($socket);
        return ['ok' => false, 'stage' => 'mail_from', 'error' => $r['raw'] ?: 'MAIL FROM rejected'];
    }

    $send($socket, 'RCPT TO:<' . $toEmail . '>');
    $r = $read($socket);
    if (!in_array($r['code'], [250, 251], true)) {
        fclose($socket);
        return ['ok' => false, 'stage' => 'rcpt_to', 'error' => $r['raw'] ?: 'RCPT TO rejected'];
    }

    $send($socket, 'DATA');
    $r = $read($socket);
    if ($r['code'] !== 354) {
        fclose($socket);
        return ['ok' => false, 'stage' => 'data', 'error' => $r['raw'] ?: 'DATA command rejected'];
    }

    $rawMessage = implode("\r\n", $headers) . "\r\n\r\n" . $multipartPayload;
    $rawMessage = str_replace(["\r\n", "\r"], "\n", $rawMessage);
    $rawMessage = str_replace("\n", "\r\n", $rawMessage);
    // RFC 5321 dot-stuffing so lines beginning with "." never truncate DATA early
    $rawMessage = preg_replace('/^\./m', '..', $rawMessage);
    $send($socket, $rawMessage . "\r\n.");
    $r = $read($socket);
    $sent = in_array($r['code'], [250, 251], true);
    $send($socket, 'QUIT');
    fclose($socket);
    return ['ok' => $sent, 'stage' => $sent ? 'sent' : 'data_end', 'error' => $sent ? '' : ($r['raw'] ?: 'Message rejected after DATA')];
}

function dnSendGmailSmtp($toEmail, $subject, $htmlBody, $senderName = 'Big 4 Digitals') {
    if (getenv('DIGITALSNOVA_SKIP_SMTP') === '1') {
        return true;
    }
    $dataDir = dnResolveDataDir();
    $mailCfg = dnGetMailSettings($dataDir);

    $smtpHost = trim((string)($mailCfg['smtpHost'] ?? 'smtp.gmail.com'));
    $smtpPort = intval($mailCfg['smtpPort'] ?? 465) ?: 465;
    $smtpSecurity = strtolower(trim((string)($mailCfg['smtpSecurity'] ?? ($smtpPort === 587 ? 'tls' : 'ssl'))));
    $smtpUser = trim((string)($mailCfg['smtpUser'] ?? ''));
    $smtpPass = (string)($mailCfg['smtpPass'] ?? '');
    $senderNameClean = trim((string)$senderName) !== '' ? trim((string)$senderName) : ($mailCfg['fromName'] ?? 'Big 4 Digitals');

    $isGmailRelay = (stripos($smtpHost, 'gmail.com') !== false || stripos($smtpHost, 'googlemail.com') !== false);
    $configuredFrom = trim((string)($mailCfg['fromEmail'] ?? $smtpUser));
    // On Gmail relay, From MUST align with authenticated Gmail account to preserve valid DKIM & SPF alignment
    $effectiveFrom = ($isGmailRelay || !filter_var($configuredFrom, FILTER_VALIDATE_EMAIL)) ? $smtpUser : $configuredFrom;

    $replyTo = trim((string)($mailCfg['replyTo'] ?? ''));
    // Avoid free-mail From -> different @gmail.com Reply-To mismatch (major Gmail spam trigger)
    $useReplyTo = '';
    if (filter_var($replyTo, FILTER_VALIDATE_EMAIL) && strtolower($replyTo) !== strtolower($effectiveFrom)) {
        $fromDom = strtolower(substr(strrchr($effectiveFrom, '@') ?: '', 1));
        $replyDom = strtolower(substr(strrchr($replyTo, '@') ?: '', 1));
        if (!($fromDom === 'gmail.com' && $replyDom === 'gmail.com')) {
            $useReplyTo = $replyTo;
        }
    }

    $cleanPlainText = dnBuildPlainTextFromHtml($htmlBody, $subject);

    $boundary = '=_b4d_' . bin2hex(random_bytes(12));
    $encodedSubject = dnEncodeMailHeaderText($subject);
    $encodedSender = dnEncodeMailHeaderText($senderNameClean);
    $fromHeader = $encodedSender !== '' ? ($encodedSender . ' <' . $effectiveFrom . '>') : ('<' . $effectiveFrom . '>');
    $msgDomain = strtolower(substr(strrchr($effectiveFrom, '@') ?: '@big4digital.com', 1));
    $messageId = '<' . gmdate('YmdHis') . '.' . bin2hex(random_bytes(8)) . '@' . $msgDomain . '>';
    $dateHeader = date('r');
    $ehloDomain = 'big4digital.com';

    $commonHeaders = [
        'MIME-Version: 1.0',
        'Date: ' . $dateHeader,
        'From: ' . $fromHeader,
        'Message-ID: ' . $messageId
    ];
    if ($useReplyTo !== '') {
        $commonHeaders[] = 'Reply-To: ' . ($encodedSender !== '' ? ($encodedSender . ' <' . $useReplyTo . '>') : ('<' . $useReplyTo . '>'));
    }
    $commonHeaders[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';

    $smtpHeaders = array_merge($commonHeaders, [
        'To: <' . $toEmail . '>',
        'Subject: ' . $encodedSubject
    ]);

    // Base64-encode both MIME parts with 76-char RFC-compliant line wrapping (fixes >998-char HTML line length violations)
    $plainB64 = rtrim(chunk_split(base64_encode($cleanPlainText), 76, "\r\n"));
    $htmlB64 = rtrim(chunk_split(base64_encode((string)$htmlBody), 76, "\r\n"));

    $bodyParts = [
        '--' . $boundary,
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        $plainB64,
        '--' . $boundary,
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        $htmlB64,
        '--' . $boundary . '--'
    ];
    $multipartPayload = implode("\r\n", $bodyParts);

    $attempts = [[$smtpHost, $smtpPort, $smtpSecurity]];
    if ($isGmailRelay) {
        if ($smtpPort !== 587) $attempts[] = ['smtp.gmail.com', 587, 'tls'];
        if ($smtpPort !== 465) $attempts[] = ['smtp.gmail.com', 465, 'ssl'];
    } elseif ($smtpPort === 465) {
        $attempts[] = [$smtpHost, 587, 'tls'];
    } elseif ($smtpPort === 587) {
        $attempts[] = [$smtpHost, 465, 'ssl'];
    }

    $lastError = '';
    foreach ($attempts as $att) {
        list($h, $p, $sec) = $att;
        $res = dnAttemptSmtpTransaction($h, $p, $sec, $smtpUser, $smtpPass, $effectiveFrom, $toEmail, $smtpHeaders, $multipartPayload, $ehloDomain, false);
        if (!empty($res['ok'])) {
            $trace = ['ok' => true, 'transport' => "{$h}:{$p} ({$sec})", 'fromEmail' => $effectiveFrom, 'error' => ''];
            $GLOBALS['dn_last_mail_trace'] = $trace;
            dnRecordMailLog($dataDir, array_merge($trace, ['to' => $toEmail, 'subject' => $subject, 'at' => date('c')]));
            return true;
        }
        $lastError = ($res['stage'] ?? 'smtp') . ': ' . ($res['error'] ?? 'failed');
    }

    // Fallback to Hostinger local MTA ONLY with big4digital.com address (never forge @gmail.com from non-Google IPs)
    $fallbackFrom = (strtolower(substr(strrchr($effectiveFrom, '@') ?: '', 1)) === 'big4digital.com')
        ? $effectiveFrom
        : 'noreply@big4digital.com';
    $fallbackHeaders = [
        'MIME-Version: 1.0',
        'Date: ' . $dateHeader,
        'From: ' . ($encodedSender !== '' ? ($encodedSender . ' <' . $fallbackFrom . '>') : ('<' . $fallbackFrom . '>')),
        'Reply-To: ' . ($encodedSender !== '' ? ($encodedSender . ' <' . ($mailCfg['replyTo'] ?: 'big4digitaladvisory@gmail.com') . '>') : '<big4digitaladvisory@gmail.com>'),
        'Message-ID: <' . gmdate('YmdHis') . '.' . bin2hex(random_bytes(8)) . '@big4digital.com>',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"'
    ];
    $ok = @mail($toEmail, $encodedSubject, $multipartPayload, implode("\r\n", $fallbackHeaders), '-f ' . $fallbackFrom);
    $trace = [
        'ok' => (bool)$ok,
        'transport' => 'php_mail_fallback',
        'fromEmail' => $fallbackFrom,
        'error' => 'SMTP failed (' . $lastError . '); used php mail() fallback'
    ];
    $GLOBALS['dn_last_mail_trace'] = $trace;
    dnRecordMailLog($dataDir, array_merge($trace, ['to' => $toEmail, 'subject' => $subject, 'at' => date('c')]));
    return (bool)$ok;
}

function dnDiagnoseMailDelivery($dataDir) {
    $cfg = dnGetMailSettings($dataDir);
    $host = $cfg['smtpHost'];
    $port = intval($cfg['smtpPort']) ?: 465;
    $sec = strtolower($cfg['smtpSecurity'] ?: ($port === 587 ? 'tls' : 'ssl'));
    $user = $cfg['smtpUser'];
    $pass = $cfg['smtpPass'];

    $smtpProbe = dnAttemptSmtpTransaction($host, $port, $sec, $user, $pass, $user, $user, [], '', 'big4digital.com', true);
    $fallbackProbe = null;
    if (empty($smtpProbe['ok'])) {
        $altPort = ($port === 465) ? 587 : 465;
        $altSec = ($altPort === 587) ? 'tls' : 'ssl';
        $fallbackProbe = dnAttemptSmtpTransaction($host, $altPort, $altSec, $user, $pass, $user, $user, [], '', 'big4digital.com', true);
    }

    $txtRecords = @dns_get_record('big4digital.com', DNS_TXT) ?: [];
    $dmarcRecords = @dns_get_record('_dmarc.big4digital.com', DNS_TXT) ?: [];
    $mxRecords = @dns_get_record('big4digital.com', DNS_MX) ?: [];

    $spfFound = false;
    $spfValue = '';
    foreach ($txtRecords as $rec) {
        $txt = (string)($rec['txt'] ?? '');
        if (stripos($txt, 'v=spf1') !== false) {
            $spfFound = true;
            $spfValue = $txt;
            break;
        }
    }
    $dmarcFound = false;
    $dmarcValue = '';
    foreach ($dmarcRecords as $rec) {
        $txt = (string)($rec['txt'] ?? '');
        if (stripos($txt, 'v=DMARC1') !== false) {
            $dmarcFound = true;
            $dmarcValue = $txt;
            break;
        }
    }

    $issues = [];
    if (empty($smtpProbe['ok']) && empty($fallbackProbe['ok'])) {
        $issues[] = 'SMTP authentication failed (' . ($smtpProbe['error'] ?? 'unknown') . '). Configure valid Gmail App Password for big4digitaladvisory@gmail.com or Hostinger Email SMTP.';
    }
    if (stripos($user, 'digitalsnova') !== false) {
        $issues[] = 'Sender email is still set to digitalsnovaofficial@gmail.com. Switch to big4digitaladvisory@gmail.com (with its 16-char Google App Password) or support@big4digital.com so From matches your brand.';
    }
    if (strtolower($user) !== strtolower($cfg['replyTo']) && stripos($user, '@gmail.com') !== false && stripos($cfg['replyTo'], '@gmail.com') !== false) {
        $issues[] = 'Reply-To (' . $cfg['replyTo'] . ') differs from SMTP From (' . $user . '); cross-Gmail reply headers are suppressed automatically to avoid spam filters.';
    }
    if (!$spfFound) {
        $issues[] = 'Missing SPF TXT record on big4digital.com DNS.';
    }
    if (!$dmarcFound) {
        $issues[] = 'Missing DMARC TXT record at _dmarc.big4digital.com.';
    }

    $logs = dnReadJsonFile($dataDir . '/mail_logs.json', []);
    return [
        'settings' => dnMaskMailSettings($cfg),
        'smtpProbe' => $smtpProbe,
        'fallbackProbe' => $fallbackProbe,
        'dns' => [
            'domain' => 'big4digital.com',
            'spfFound' => $spfFound,
            'spfValue' => $spfValue,
            'dmarcFound' => $dmarcFound,
            'dmarcValue' => $dmarcValue,
            'mxCount' => count($mxRecords),
            'recommendedSpf' => 'v=spf1 include:_spf.mail.hostinger.com include:_spf.google.com ~all',
            'recommendedDmarc' => 'v=DMARC1; p=quarantine; rua=mailto:big4digitaladvisory@gmail.com; adkim=r; aspf=r'
        ],
        'issues' => $issues,
        'recentLogs' => is_array($logs) ? array_slice($logs, 0, 10) : []
    ];
}


