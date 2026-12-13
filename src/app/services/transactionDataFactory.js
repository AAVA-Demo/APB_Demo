(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var API_BASE='/api/transactions';
return{getMonthlyTransactions:function(){
return $http.get(API_BASE+'/monthly').then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});},getCardTransactions:function(cardId){
return $http.get(API_BASE+'?cardId='+cardId).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});},getTransactions:function(startDate,endDate){
var cacheKey='trans_'+startDate+'_'+endDate;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var params={startDate:startDate,endDate:endDate};
return $http.get(API_BASE,{params:params}).then(function(response){
cache.put(cacheKey,response.data,{maxAge:600000});
return response.data;}).catch(function(error){
return $q.reject(error);});},getAllTransactions:function(){
return $http.get(API_BASE).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});},getTransactionsByCategory:function(category){
return $http.get(API_BASE+'?category='+category).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});},getMonthlySummary:function(){
return $http.get(API_BASE+'/monthly-summary').then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}};
}]);
})();