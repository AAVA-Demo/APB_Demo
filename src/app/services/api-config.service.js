(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo',endpoints:{dashboard:'/api/dashboard/kpis',cards:'/api/cards',cardDetail:'/api/cards/:cardId/summary',analytics:'/api/analytics/spending'},timeout:10000});
})();