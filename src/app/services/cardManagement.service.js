(function(){
'use strict';
angular.module('creditCardApp').service('cardManagementService',['$http','$q','CardModel',function($http,$q,CardModel){
const self=this;
self.getAllCards=function(){
const deferred=$q.defer();
$http.get('/api/cards').then(function(response){
const cards=response.data.map(function(c){return new CardModel(c);});
deferred.resolve(cards);
},function(error){
const mockCards=self.generateMockCards();
deferred.resolve(mockCards);
});
return deferred.promise;
};
self.generateMockCards=function(){
return[new CardModel({cardId:'CARD-001',cardNumber:'4111111111111111',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:50000,availableCredit:30000,currentBalance:20000,outstandingAmount:20000,monthlySpend:5000,lastTransactionDate:new Date(),status:'Active'}),new CardModel({cardId:'CARD-002',cardNumber:'5500000000000004',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Bank B',creditLimit:30000,availableCredit:15000,currentBalance:15000,outstandingAmount:15000,monthlySpend:3000,lastTransactionDate:new Date(),status:'Active'}),new CardModel({cardId:'CARD-003',cardNumber:'340000000000009',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:70000,availableCredit:50000,currentBalance:20000,outstandingAmount:20000,monthlySpend:4000,lastTransactionDate:new Date(),status:'Active'})];
};
}]);
})();