(function(){
'use strict';
angular.module('creditCardApp').factory('cardApiFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var API_BASE='/api';
return{getAllCards:function(){
var cacheKey='allCards';
var cachedData=cache.get(cacheKey);
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_BASE+'/cards').then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){return $q.reject(error);});
},getCardTransactions:function(cardId){
var cacheKey='transactions_'+cardId;
var cachedData=cache.get(cacheKey);
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_BASE+'/cards/'+cardId+'/transactions').then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){return $q.reject(error);});
}};
}]);
})();