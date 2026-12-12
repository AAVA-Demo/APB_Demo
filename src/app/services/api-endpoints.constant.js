(function(){
'use strict';
angular.module('creditCardApp').constant('API_ENDPOINTS',{BASE_URL:'/api',DASHBOARD_KPIS:'/api/dashboard/kpis',CARDS:'/api/cards',CARD_ANALYTICS:'/api/cards/:cardId/analytics',TRANSACTIONS_CATEGORIZED:'/api/transactions/categorized',TRANSACTIONS_TRENDS:'/api/transactions/trends'});
})();