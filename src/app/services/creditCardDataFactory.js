(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var API_BASE='/api/cards';
return{getAllCards:function(){
var cached=cache.get('allCards');
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE).then(function(response){
cache.put('allCards',response.data);
return response.data;}).catch(function(error){
return $q.reject(error);});},getCardDetails:function(cardId){
var cacheKey='card_'+cardId;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/'+cardId).then(function(response){
cache.put(cacheKey,response.data);
return response.data;}).catch(function(error){
return $q.reject(error);});},getCardSummaries:function(){
return $http.get(API_BASE+'/summary').then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});},getCardSpendAnalysis:function(cardId){
return $http.get(API_BASE+'/'+cardId+'/spend-analysis').then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}};
}]);
})();