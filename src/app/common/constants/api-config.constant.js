(function() {
'use strict';
angular.module('creditCardApp').constant('API_CONFIG', {
baseUrl: 'https://api.creditcard.demo',
endpoints: {
auth: '/api/auth/session',
cards: '/api/cards',
cardsSummary: '/api/cards/summary',
userProfile: '/api/user/profile',
transactions: '/api/transactions'
}
});
})();