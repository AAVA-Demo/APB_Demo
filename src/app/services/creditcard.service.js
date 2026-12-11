(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','AuthService','$cacheFactory',function($http,$q,AuthService,$cacheFactory){
var self=this;
var cache=$cacheFactory('creditCardCache');
self.fetchAllCards=function(){
var cached=cache.get('allCards');
if(cached){
return $q.resolve(cached);
}
return $http({method:'GET',url:'/api/cards',headers:AuthService.getAuthHeaders()}).then(function(response){
var cards=response.data||self._getMockCards();
cache.put('allCards',cards);
return cards;
},function(error){
return self._getMockCards();
});
};
self._getMockCards=function(){
return[
{cardId:'1',cardNumber:'****1234',cardHolderName:'John Doe',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,monthlySpend:1200,status:'active'},
{cardId:'2',cardNumber:'****5678',cardHolderName:'John Doe',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1800,status:'active'},
{cardId:'3',cardNumber:'****9012',cardHolderName:'John Doe',creditLimit:5000,availableCredit:4000,outstandingAmount:1000,monthlySpend:600,status:'active'}
];
};
self.clearCache=function(){
cache.removeAll();
};
}]);
})();