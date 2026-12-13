(function(){
'use strict';
angular.module('creditCardApp.cards').service('transactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var self=this;self.getCardWiseSpend=function(){
var deferred=$q.defer();$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactionsSummary).then(function(response){
deferred.resolve(response.data||[]);},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();