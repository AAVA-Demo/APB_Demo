/*
File: src/js/services/dataService.js
Description: AngularJS service to provide mock data for the application.
Author: Senior UI Engineer
Date: 2023-10-27
*/

(function() {
    'use strict';

    // 3. SERVICE
    // This service encapsulates all data access logic.
    // It provides mock data for credit cards and transactions.
    // In a real-world application, this service would make HTTP requests to a backend API.

    angular
        .module('creditCardDashboardApp')
        .factory('dataService', dataService);

    function dataService($q, $timeout) {

        // --- MOCK DATA --- //

        var creditCards = [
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

        // --- PRIVATE HELPER FUNCTIONS --- //

        // Helper to generate random transactions
        function generateTransactions() {
            var transactions = [];
            var merchants = [
                { name: 'Amazon Spain', category: 'Shopping', location: 'Madrid, Spain' },
                { name: 'PcComponentes', category: 'Electronics', location: 'Alhama de Murcia, Spain' },
                { name: 'Glovo', category: 'Food Delivery', location: 'Barcelona, Spain' },
                { name: 'Just Eat Spain', category: 'Food Delivery', location: 'Madrid, Spain' },
                { name: 'Uber', category: 'Transport', location: 'Lisbon, Portugal' },
                { name: 'Cabify', category: 'Transport', location: 'Valencia, Spain' },
                { name: 'MediaMarkt Digital', category: 'Electronics', location: 'Online' },
                { name: 'Mercadona Online', category: 'Groceries', location: 'Online' },
                { name: 'Entradas', category: 'Entertainment', location: 'Online' },
                { name: 'eDreams', category: 'Travel', location: 'Online' },
                { name: 'PromoFarma', category: 'Health', location: 'Online' },
                { name: 'Worten', category: 'Electronics', location: 'Online' }
            ];

            for (var i = 1; i <= 100; i++) {
                var randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];
                var randomCardId = Math.floor(Math.random() * 3) + 1;
                var randomAmount = parseFloat((Math.random() * (300 - 5) + 5).toFixed(2));
                
                // Generate a date within the last 12 months
                var date = new Date();
                date.setMonth(date.getMonth() - Math.floor(Math.random() * 12));
                date.setDate(Math.floor(Math.random() * 28) + 1);

                transactions.push({
                    id: 'TX' + (1000 + i),
                    date: date.toISOString().split('T')[0], // Format as YYYY-MM-DD
                    merchant: randomMerchant.name,
                    amount: randomAmount,
                    category: randomMerchant.category,
                    cardId: randomCardId,
                    location: randomMerchant.location
                });
            }
            return transactions;
        }

        var transactions = generateTransactions();

        // --- PUBLIC API --- //

        var service = {
            getCards: getCards,
            getTransactions: getTransactions
        };

        return service;

        // Function to get credit cards. Simulates an async call.
        function getCards() {
            var deferred = $q.defer();
            // Simulate network latency
            $timeout(function() {
                deferred.resolve(creditCards);
            }, 500);
            return deferred.promise;
        }

        // Function to get transactions. Simulates an async call.
        function getTransactions() {
            var deferred = $q.defer();
            // Simulate network latency
            $timeout(function() {
                deferred.resolve(transactions);
            }, 500);
            return deferred.promise;
        }
    }
})();
