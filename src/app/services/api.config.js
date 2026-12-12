(function(){
'use strict';
angular.module('creditCardApp')
.constant('API_CONFIG',{
baseUrl:'https://api.creditcard.demo',
endpoints:{
cards:'/api/cards',
transactions:'/api/transactions',
monthlyTransactions:'/api/transactions/monthly',
userProfile:'/api/user/profile',
aggregatedData:'/api/dashboard/aggregated'
},
timeout:5000
});
})();