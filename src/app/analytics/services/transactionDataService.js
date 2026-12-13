(function(){
'use strict';
angular.module('creditCardApp.analytics').service('transactionDataService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;self.fetchTransactions=function(){
var deferred=$q.defer();$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions).then(function(response){
deferred.resolve(response.data||[]);},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();