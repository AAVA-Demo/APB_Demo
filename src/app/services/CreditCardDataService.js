(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.getCardSummaries=function(userId){
return ApiGatewayService.get('/cards/summary',{userId:userId}).then(function(data){
return data;
}).catch(function(){
return[{cardId:'card1',cardNumber:'****1234',cardType:'Visa',creditLimit:20000,currentBalance:5000,availableCredit:15000},{cardId:'card2',cardNumber:'****5678',cardType:'MasterCard',creditLimit:30000,currentBalance:7543.67,availableCredit:22456.33}];
});
};
}]);
})();