/**
 * File: dataService.js
 * Description: Service to provide mock data for the application.
 * Author: Senior UI Engineer
 * Date: 2023-10-27
 */
angular.module('creditCardDashboardApp').factory('dataService', ['$q', '$timeout', function($q, $timeout) {

    // Mock data for credit cards
    const creditCards = [
        {
            "id": 1,
            "cardName": "Credit Card 1",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-4567",
            "creditLimit": 50000,
            "availableCredit": 32000,
            "outstanding": 18000,
            "billingDate": "5",
            "dueDate": "25"
        },
        {
            "id": 2,
            "cardName": "Credit Card 2",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-6789",
            "creditLimit": 30000,
            "availableCredit": 18000,
            "outstanding": 12000,
            "billingDate": "10",
            "dueDate": "30"
        },
        {
            "id": 3,
            "cardName": "Credit Card 3",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-9876",
            "creditLimit": 2000,
            "availableCredit": 1300,
            "outstanding": 700,
            "billingDate": "12",
            "dueDate": "2"
        }
    ];

    // Function to generate realistic mock transactions
    function generateTransactions() {
        const transactions = [];
        const merchants = {
            'Amazon Spain': 'Shopping',
            'PcComponentes': 'Electronics',
            'Glovo': 'Food Delivery',
            'Just Eat Spain': 'Food Delivery',
            'Uber': 'Transport',
            'Cabify': 'Transport',
            'MediaMarkt Digital': 'Electronics',
            'Mercadona Online': 'Groceries',
            'Entradas': 'Entertainment',
            'eDreams': 'Travel',
            'PromoFarma': 'Health',
            'Worten': 'Electronics'
        };
        const merchantKeys = Object.keys(merchants);
        const today = new Date();

        for (let i = 1; i <= 100; i++) {
            const randomMerchant = merchantKeys[Math.floor(Math.random() * merchantKeys.length)];
            const randomCategory = merchants[randomMerchant];
            const randomDaysAgo = Math.floor(Math.random() * 365);
            const transactionDate = new Date(today);
            transactionDate.setDate(today.getDate() - randomDaysAgo);

            transactions.push({
                id: `txn_${i}`,
                date: transactionDate.toISOString(),
                merchant: randomMerchant,
                amount: parseFloat((Math.random() * (300 - 5) + 5).toFixed(2)),
                category: randomCategory,
                cardId: Math.floor(Math.random() * 3) + 1,
                description: `Online purchase from ${randomMerchant}.`
            });
        }
        return transactions;
    }

    const transactions = generateTransactions();

    // Service public API
    const service = {
        // Simulates an async API call to get credit cards
        getCreditCards: function() {
            var deferred = $q.defer();
            // Simulate network latency
            $timeout(function() {
                deferred.resolve(creditCards);
            }, 500);
            return deferred.promise;
        },

        // Simulates an async API call to get transactions
        getTransactions: function() {
            var deferred = $q.defer();
            // Simulate network latency
            $timeout(function() {
                deferred.resolve(transactions);
            }, 800);
            return deferred.promise;
        }
    };

    return service;
}]);