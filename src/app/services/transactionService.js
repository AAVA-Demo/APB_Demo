(function() {
    'use strict';
    angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
        const self = this;
        let cachedTransactions = null;
        self.getTransactions = function(filter) {
            const deferred = $q.defer();
            let url = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions;
            const params = [];
            if (filter) {
                if (filter.cardId) params.push('cardId=' + filter.cardId);
                if (filter.startDate) params.push('startDate=' + filter.startDate);
                if (filter.endDate) params.push('endDate=' + filter.endDate);
                if (filter.minAmount) params.push('minAmount=' + filter.minAmount);
                if (filter.maxAmount) params.push('maxAmount=' + filter.maxAmount);
            }
            if (params.length > 0) {
                url += '?' + params.join('&');
            }
            $http.get(url).then(function(response) {
                cachedTransactions = response.data || mockTransactions();
                deferred.resolve(applyClientFilter(cachedTransactions, filter));
            }, function(error) {
                cachedTransactions = mockTransactions();
                deferred.resolve(applyClientFilter(cachedTransactions, filter));
            });
            return deferred.promise;
        };
        self.getTransactionById = function(transactionId) {
            const deferred = $q.defer();
            if (cachedTransactions) {
                const transaction = cachedTransactions.find(t => t.transactionId === transactionId);
                deferred.resolve(transaction);
            } else {
                self.getTransactions().then(function(transactions) {
                    const transaction = transactions.find(t => t.transactionId === transactionId);
                    deferred.resolve(transaction);
                });
            }
            return deferred.promise;
        };
        function applyClientFilter(transactions, filter) {
            if (!filter) return transactions;
            return transactions.filter(function(t) {
                if (filter.cardId && t.cardId !== filter.cardId) return false;
                if (filter.startDate && new Date(t.date) < new Date(filter.startDate)) return false;
                if (filter.endDate && new Date(t.date) > new Date(filter.endDate)) return false;
                if (filter.minAmount && t.amount < filter.minAmount) return false;
                if (filter.maxAmount && t.amount > filter.maxAmount) return false;
                return true;
            });
        }
        function mockTransactions() {
            return [
                {transactionId: 'txn1', cardId: 'card1', cardName: 'Visa Platinum', amount: 1250, merchant: 'Amazon', category: 'Shopping', date: '2024-01-15', description: 'Online purchase', status: 'Posted'},
                {transactionId: 'txn2', cardId: 'card1', cardName: 'Visa Platinum', amount: 850, merchant: 'Shell Gas', category: 'Fuel', date: '2024-01-18', description: 'Fuel refill', status: 'Posted'},
                {transactionId: 'txn3', cardId: 'card2', cardName: 'MasterCard Gold', amount: 2100, merchant: 'Delta Airlines', category: 'Travel', date: '2024-01-20', description: 'Flight booking', status: 'Posted'},
                {transactionId: 'txn4', cardId: 'card2', cardName: 'MasterCard Gold', amount: 450, merchant: 'Olive Garden', category: 'Food & Dining', date: '2024-01-22', description: 'Dinner', status: 'Posted'},
                {transactionId: 'txn5', cardId: 'card3', cardName: 'Amex Blue', amount: 3200, merchant: 'Best Buy', category: 'Shopping', date: '2024-01-25', description: 'Electronics', status: 'Posted'},
                {transactionId: 'txn6', cardId: 'card3', cardName: 'Amex Blue', amount: 180, merchant: 'Netflix', category: 'Entertainment', date: '2024-01-28', description: 'Subscription', status: 'Posted'},
                {transactionId: 'txn7', cardId: 'card1', cardName: 'Visa Platinum', amount: 950, merchant: 'Walmart', category: 'Shopping', date: '2024-02-01', description: 'Groceries', status: 'Posted'},
                {transactionId: 'txn8', cardId: 'card2', cardName: 'MasterCard Gold', amount: 650, merchant: 'Starbucks', category: 'Food & Dining', date: '2024-02-05', description: 'Coffee', status: 'Pending'}
            ];
        }
    }]);
})();