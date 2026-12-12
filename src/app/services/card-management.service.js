(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('cardCache');
self.getCardDetails=function(cardIds){
var deferred=$q.defer();
var cachedData=cache.get('cardDetails');
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;
}
var mockCards=[
{cardId:'card-001',userId:'user-123',cardNumber:'****1234',cardType:'Visa',creditLimit:50000,currentBalance:12500,availableCredit:37500,status:'Active'},
{cardId:'card-002',userId:'user-123',cardNumber:'****5678',cardType:'MasterCard',creditLimit:30000,currentBalance:9000,availableCredit:21000,status:'Active'},
{cardId:'card-003',userId:'user-123',cardNumber:'****9012',cardType:'Visa',creditLimit:75000,currentBalance:22500,availableCredit:52500,status:'Active'}
];
mockCards.forEach(function(card){
card.utilization=((card.currentBalance/card.creditLimit)*100).toFixed(2);
});
cache.put('cardDetails',mockCards);
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();