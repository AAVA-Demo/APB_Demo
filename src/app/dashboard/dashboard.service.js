(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.getCardData=function(){
return $http.get('/api/cards').then(function(response){
if(response.data){
return response.data.map(function(card){
card.availableCredit=card.totalCreditLimit-card.currentBalance;
return card;
});
}
return[];
}).catch(function(error){
console.error('Error fetching card data:',error);
if(error.status===401){
return $q.reject('Authentication required');
}
return $q.reject('Failed to load card data');
});
};
self.getMockCardData=function(){
var mockCards=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'Chase Bank',totalCreditLimit:10000,currentBalance:3500,outstandingAmount:3500,monthlySpend:1200,lastUpdated:new Date()},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',bankName:'Citi Bank',totalCreditLimit:15000,currentBalance:5000,outstandingAmount:5000,monthlySpend:1800,lastUpdated:new Date()},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',bankName:'Bank of America',totalCreditLimit:8000,currentBalance:2000,outstandingAmount:2000,monthlySpend:900,lastUpdated:new Date()}
];
return $q.resolve(mockCards.map(function(card){
card.availableCredit=card.totalCreditLimit-card.currentBalance;
return card;
}));
};
}]);
})();