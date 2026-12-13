(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var API_BASE='/api';
this.getAllCards=function(){
var cacheKey='allCards';
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/cards').then(function(response){
cache.put(cacheKey,response.data,{maxAge:3000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return $http.get(API_BASE+'/cards/'+cardId).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();