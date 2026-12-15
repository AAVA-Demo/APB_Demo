(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','$interval','$cacheFactory',function($http,$q,$interval,$cacheFactory){
var cache=$cacheFactory('cardCache');
var API_BASE='/api';
this.getAllCards=function(){
var cached=cache.get('cards');
if(cached&&(Date.now()-cached.timestamp<30000)){
return $q.resolve(cached.data);
}
return $http.get(API_BASE+'/cards').then(function(response){
var cards=response.data||[];
cache.put('cards',{data:cards,timestamp:Date.now()});
return cards;
},function(error){
var fallback=cache.get('cards');
if(fallback){
return fallback.data;
}
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return this.getAllCards().then(function(cards){
return cards.find(function(c){return c.id===cardId;})||null;
});
};
}]);
})();