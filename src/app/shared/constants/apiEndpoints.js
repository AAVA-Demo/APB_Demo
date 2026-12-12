(function() {
'use strict';
angular.module('creditCardApp').constant('API_ENDPOINTS', {
baseUrl: 'https://api.creditcard.demo',
creditCards: '/api/creditcards',
transactions: '/api/transactions',
auth: '/api/auth'
});
})();