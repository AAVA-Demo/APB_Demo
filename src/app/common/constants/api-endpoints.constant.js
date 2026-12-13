(function(){
'use strict';
angular.module('creditCardApp').constant('API_ENDPOINTS',{cards:'/api/cards',cardById:'/api/cards/:cardId',transactions:'/api/transactions',monthlyTransactions:'/api/transactions?month=:month',auth:'/api/auth'});
})();