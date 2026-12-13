(function() {
'use strict';
angular.module('creditCardApp').constant('API_CONFIG', {
baseUrl: '/api',
endpoints: {
kpis: '/dashboard/kpis',
cards: '/cards',
cardAnalytics: '/cards/:cardId/analytics',
transactions: '/transactions'
}
});
})();