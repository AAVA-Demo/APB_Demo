(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('transactionAggregationService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;self.getMonthlySpend=function(){
var deferred=$q.defer();$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsMonthly).then(function(response){
var monthlySpend=response.data.totalSpend||0;deferred.resolve(monthlySpend);},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();