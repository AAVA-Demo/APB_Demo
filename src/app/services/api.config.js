(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo',endpoints:{creditCards:'/api/creditcards',transactionsHistory:'/api/transactions/history',transactionsCategorized:'/api/transactions/categorized'}});
})();