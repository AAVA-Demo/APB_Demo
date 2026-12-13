(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('creditCardCache');
self.fetchAllCards=function(){
var cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
return $http.get('/api/cards/summary').then(function(response){
var cards=response.data||[{cardId:'1',cardName:'Visa Platinum',cardNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8000,cardType:'Visa'},{cardId:'2',cardName:'MasterCard Gold',cardNumber:'**** **** **** 5678',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,monthlySpend:5000,cardType:'MasterCard'}];
cache.put('allCards',cards);
setTimeout(function(){cache.remove('allCards');},30000);
return cards;
},function(error){
return $q.reject(error);
});
};
}]);
})();