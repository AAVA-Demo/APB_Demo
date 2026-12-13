(function(){
'use strict';
angular.module('app.dashboard')
.service('CreditCardDataService',['$http','$q',function($http,$q){
var vm=this;
vm.fetchAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data;
},function(error){
var mockCards=[{cardId:'card001',cardNumber:'****1234',cardHolderName:'John Doe',bankName:'Chase Bank',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,monthlySpend:1200,lastUpdated:new Date()},{cardId:'card002',cardNumber:'****5678',cardHolderName:'John Doe',bankName:'Bank of America',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1800,lastUpdated:new Date()},{cardId:'card003',cardNumber:'****9012',cardHolderName:'John Doe',bankName:'Citibank',creditLimit:8000,availableCredit:6000,outstandingAmount:2000,monthlySpend:950,lastUpdated:new Date()},{cardId:'card004',cardNumber:'****3456',cardHolderName:'John Doe',bankName:'Wells Fargo',creditLimit:12000,availableCredit:9500,outstandingAmount:2500,monthlySpend:1400,lastUpdated:new Date()},{cardId:'card005',cardNumber:'****7890',cardHolderName:'John Doe',bankName:'Capital One',creditLimit:20000,availableCredit:16000,outstandingAmount:4000,monthlySpend:2100,lastUpdated:new Date()}];
return mockCards;
});
};
}]);
})();