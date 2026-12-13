(function(){
'use strict';
angular.module('app.cardManagement')
.service('CreditCardRepositoryService',['$http','$q',function($http,$q){
var vm=this;
vm.fetchCardDetails=function(cardIds){
var promises=cardIds.map(function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return vm.getMockCard(cardId);
});
});
return $q.all(promises);
};
vm.fetchCardById=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return vm.getMockCard(cardId);
});
};
vm.getMockCard=function(cardId){
var mockCards={card001:{cardId:'card001',cardNumber:'****1234',cardHolderName:'John Doe',bankName:'Chase Bank',cardType:'Visa',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,monthlySpend:1200,utilizationRate:25,lastUpdated:new Date()},card002:{cardId:'card002',cardNumber:'****5678',cardHolderName:'John Doe',bankName:'Bank of America',cardType:'Mastercard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1800,utilizationRate:20,lastUpdated:new Date()},card003:{cardId:'card003',cardNumber:'****9012',cardHolderName:'John Doe',bankName:'Citibank',cardType:'Visa',creditLimit:8000,availableCredit:6000,outstandingAmount:2000,monthlySpend:950,utilizationRate:25,lastUpdated:new Date()},card004:{cardId:'card004',cardNumber:'****3456',cardHolderName:'John Doe',bankName:'Wells Fargo',cardType:'Amex',creditLimit:12000,availableCredit:9500,outstandingAmount:2500,monthlySpend:1400,utilizationRate:21,lastUpdated:new Date()},card005:{cardId:'card005',cardNumber:'****7890',cardHolderName:'John Doe',bankName:'Capital One',cardType:'Visa',creditLimit:20000,availableCredit:16000,outstandingAmount:4000,monthlySpend:2100,utilizationRate:20,lastUpdated:new Date()}};
return mockCards[cardId]||{cardId:cardId,cardNumber:'****0000',cardHolderName:'John Doe',bankName:'Unknown',cardType:'Unknown',creditLimit:0,availableCredit:0,outstandingAmount:0,monthlySpend:0,utilizationRate:0,lastUpdated:new Date()};
};
}]);
})();