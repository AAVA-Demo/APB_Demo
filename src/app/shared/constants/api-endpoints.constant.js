(function(){
'use strict';
angular.module('creditCardApp')
.constant('API_ENDPOINTS',{
BASE_URL:'https://api.creditcard.demo',
CARDS:'/api/cards',
CARD_BY_ID:'/api/cards/:cardId',
DASHBOARD_KPIS:'/api/dashboard/kpis',
TRANSACTIONS:'/api/transactions',
TRANSACTION_SPEND:'/api/transactions/spend',
TRANSACTION_TREND:'/api/transactions/trend',
CATEGORY_SUMMARY:'/api/analytics/category-summary',
USER_PROFILE:'/api/user/profile',
AUTH_SESSION:'/api/auth/session'
});
})();