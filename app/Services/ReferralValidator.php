<?php

namespace App\Services;

use PDO;
use Throwable;

class ReferralValidator
{
    /**
     * Verify if a username corresponds to an existing registered user in the database.
     */
    public static function isValidUser(string $username): bool
    {
        if (!preg_match('/^[a-zA-Z0-9_]{3,32}$/', $username)) {
            return false;
        }

        try {
            $pdo = new PDO(
                'mysql:host=127.0.0.1;dbname=portal;charset=utf8mb4',
                'portal_app',
                'JFShKXAwBlHuQLifBDlVE9NmP0hsN',
                [PDO::ATTR_TIMEOUT => 2]
            );

            $tables = [
                ['table' => 'users', 'column' => 'name'],
                ['table' => 'investors', 'column' => 'name'],
                ['table' => 'investment_proposals', 'column' => 'discord_username'],
                ['table' => 'onboarding_suggestions', 'column' => 'author_username'],
            ];

            foreach ($tables as $t) {
                $stmt = $pdo->prepare("SELECT 1 FROM {$t['table']} WHERE LOWER({$t['column']}) = LOWER(:u) LIMIT 1");
                $stmt->execute(['u' => $username]);
                if ($stmt->fetchColumn()) {
                    return true;
                }
            }
        } catch (Throwable $e) {
            return false;
        }

        return false;
    }
}
