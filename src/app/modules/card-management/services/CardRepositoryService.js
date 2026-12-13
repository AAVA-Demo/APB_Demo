(function(){
'use strict';
angular.module('multiCardManagement').service('CardRepositoryService',CardRepositoryService);
CardRepositoryService.$inject=['$http','$q','$cacheFactory','AuthService'];
function CardRepositoryService($http,$q,$cacheFactory,AuthService){
var vm=this;
var cache=$cacheFactory('cardCache');
vm.getCardsByIds=function(cardIds){
var cacheKey='cards_'+cardIds.join('_');
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
var mockCards=[
{cardId:'C001',cardNumber:'****1234',cardType:'Visa',cardHolderName:'John Doe',totalCreditLimit:50000,currentBalance:15000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,utilizationPercentage:30,isActive:true,lastUpdated:new Date()},
{cardId:'C002',cardNumber:'****5678',cardType:'Mastercard',cardHolderName:'John Doe',totalCreditLimit:30000,currentBalance:5000,availableCredit:25000,outstandingAmount:5000,monthlySpend:3200,utilizationPercentage:16.67,isActive:true,lastUpdated:new Date()},
{cardId:'C003',cardNumber:'****9012',cardType:'Amex',cardHolderName:'John Doe',totalCreditLimit:75000,currentBalance:22000,availableCredit:53000,outstandingAmount:22000,monthlySpend:12000,utilizationPercentage:29.33,isActive:true,lastUpdated:new Date()},
{cardId:'C004',cardNumber:'****3456',cardType:'Visa',cardHolderName:'John Doe',totalCreditLimit:40000,currentBalance:8000,availableCredit:32000,outstandingAmount:8000,monthlySpend:5000,utilizationPercentage:20,isActive:true,lastUpdated:new Date()},
{cardId:'C005',cardNumber:'****7890',cardType:'Mastercard',cardHolderName:'John Doe',totalCreditLimit:60000,currentBalance:18000,availableCredit:42000,outstandingAmount:18000,monthlySpend:9500,utilizationPercentage:30,isActive:true,lastUpdated:new Date()},
{cardId:'C006',cardNumber:'****2468',cardType:'Visa',cardHolderName:'John Doe',totalCreditLimit:35000,currentBalance:7000,availableCredit:28000,outstandingAmount:7000,monthlySpend:4200,utilizationPercentage:20,isActive:true,lastUpdated:new Date()},
{cardId:'C007',cardNumber:'****1357',cardType:'Mastercard',cardHolderName:'John Doe',totalCreditLimit:55000,currentBalance:16500,availableCredit:38500,outstandingAmount:16500,monthlySpend:8800,utilizationPercentage:30,isActive:true,lastUpdated:new Date()},
{cardId:'C008',cardNumber:'****8642',cardType:'Visa',cardHolderName:'John Doe',totalCreditLimit:45000,currentBalance:9000,availableCredit:36000,outstandingAmount:9000,monthlySpend:5500,utilizationPercentage:20,isActive:true,lastUpdated:new Date()},
{cardId:'C009',cardNumber:'****9753',cardType:'Amex',cardHolderName:'John Doe',totalCreditLimit:80000,currentBalance:24000,availableCredit:56000,outstandingAmount:24000,monthlySpend:13000,utilizationPercentage:30,isActive:true,lastUpdated:new Date()},
{cardId:'C010',cardNumber:'****1593',cardType:'Mastercard',cardHolderName:'John Doe',totalCreditLimit:50000,currentBalance:10000,availableCredit:40000,outstandingAmount:10000,monthlySpend:6000,utilizationPercentage:20,isActive:true,lastUpdated:new Date()}
];
var filtered=mockCards.filter(function(card){return cardIds.indexOf(card.cardId)!==-1;});
setTimeout(function(){
cache.put(cacheKey,filtered);
deferred.resolve(filtered);
},400);
return deferred.promise;
};
vm.clearCache=function(){
cache.removeAll();
};
}
})();