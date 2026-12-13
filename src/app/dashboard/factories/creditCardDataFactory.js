(function(){
'use strict';
angular.module('creditCardApp.dashboard').factory('creditCardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
return{fetchAllCards:function(){
var deferred=$q.defer();$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cardsSummary).then(function(response){
deferred.resolve(response.data||[]);},function(error){
deferred.reject(error);});return deferred.promise;}};}]);
})();