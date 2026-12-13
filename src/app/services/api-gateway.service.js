(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',['$http','$q','AuthenticationFactory',function($http,$q,AuthenticationFactory){
var baseUrl='/api';
this.getAllCards=function(){
var deferred=$q.defer();
var mockData=[{cardId:'C001',cardNumber:'****1234',cardHolderName:'John Doe',bankName:'Bank A',cardType:'Visa',creditLimit:10000,availableCredit:7000,outstandingAmount:3000,monthlySpend:1500,status:'Active',lastUpdated:new Date()},{cardId:'C002',cardNumber:'****5678',cardHolderName:'John Doe',bankName:'Bank B',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:2000,status:'Active',lastUpdated:new Date()},{cardId:'C003',cardNumber:'****9012',cardHolderName:'John Doe',bankName:'Bank C',cardType:'Amex',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,monthlySpend:2500,status:'Active',lastUpdated:new Date()}];
setTimeout(function(){
deferred.resolve({data:mockData});
},500);
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
this.getAllCards().then(function(response){
var card=response.data.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve({data:card});
}else{
deferred.reject({status:404,message:'Card not found'});
}
});
return deferred.promise;
};
this.getTransactions=function(params){
var deferred=$q.defer();
var mockTransactions=[{transactionId:'T001',cardId:'C001',amount:50,category:'Food & Dining',merchant:'Restaurant A',transactionDate:new Date('2024-01-15'),description:'Dinner'},{transactionId:'T002',cardId:'C001',amount:80,category:'Fuel',merchant:'Gas Station B',transactionDate:new Date('2024-01-18'),description:'Fuel'},{transactionId:'T003',cardId:'C002',amount:200,category:'Shopping',merchant:'Mall C',transactionDate:new Date('2024-01-20'),description:'Clothing'},{transactionId:'T004',cardId:'C002',amount:150,category:'Travel',merchant:'Airline D',transactionDate:new Date('2024-02-05'),description:'Flight'},{transactionId:'T005',cardId:'C003',amount:100,category:'Entertainment',merchant:'Cinema E',transactionDate:new Date('2024-02-10'),description:'Movie'},{transactionId:'T006',cardId:'C003',amount:60,category:'Utilities',merchant:'Electric Co',transactionDate:new Date('2024-02-15'),description:'Bill'},{transactionId:'T007',cardId:'C001',amount:120,category:'Healthcare',merchant:'Pharmacy F',transactionDate:new Date('2024-03-01'),description:'Medicine'},{transactionId:'T008',cardId:'C002',amount:90,category:'Education',merchant:'Bookstore G',transactionDate:new Date('2024-03-05'),description:'Books'},{transactionId:'T009',cardId:'C003',amount:40,category:'Miscellaneous',merchant:'Store H',transactionDate:new Date('2024-03-10'),description:'Misc'}];
setTimeout(function(){
var filtered=mockTransactions;
if(params&&params.cardId){
filtered=mockTransactions.filter(function(t){return t.cardId===params.cardId;});
}
deferred.resolve({data:filtered});
},300);
return deferred.promise;
};
}]);
})();