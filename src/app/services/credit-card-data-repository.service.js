(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataRepository',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('cardCache');
self.fetchCards=function(linkedCards){
var cacheKey='cards_'+(linkedCards?linkedCards.join('_'):'all');
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
var params={};
if(linkedCards&&linkedCards.length>0){
params.cardIds=linkedCards.join(',');
}
$http.get('/api/cards',{params:params}).then(function(response){
var cards=response.data;
cache.put(cacheKey,cards);
deferred.resolve(cards);
},function(error){
var mockCards=[
{cardId:'C001',cardNumber:'****1234',cardType:'Visa',creditLimit:10000,outstandingAmount:2500,availableCredit:7500,monthlySpend:1200,issuer:'Bank A'},
{cardId:'C002',cardNumber:'****5678',cardType:'MasterCard',creditLimit:15000,outstandingAmount:3000,availableCredit:12000,monthlySpend:1500,issuer:'Bank B'},
{cardId:'C003',cardNumber:'****9012',cardType:'Amex',creditLimit:5000,outstandingAmount:2000,availableCredit:3000,monthlySpend:545.67,issuer:'Bank C'}
];
cache.put(cacheKey,mockCards);
deferred.resolve(mockCards);
});
return deferred.promise;
};
self.fetchCardById=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockCard={cardId:cardId,cardNumber:'****1234',cardType:'Visa',creditLimit:10000,outstandingAmount:2500,availableCredit:7500,monthlySpend:1200,issuer:'Bank A'};
deferred.resolve(mockCard);
});
return deferred.promise;
};
}]);
})();