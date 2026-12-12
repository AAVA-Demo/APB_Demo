(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',endpoints:{kpis:'/api/kpis',cards:'/api/cards',transactions:'/api/transactions',analytics:'/api/analytics/spending',categories:'/api/categories'}});
})();