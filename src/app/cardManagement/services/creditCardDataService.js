(function(){
'use strict';
angular.module('cardManagementModule').factory('creditCardDataService',['$http','$q',function($http,$q){
var apiBase='/api/cards';
function getCardsByUserId(userId){
return $http.get(apiBase+'?userId='+userId,{timeout:5000}).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}
function getCardDetails(cardId){
return $http.get(apiBase+'/'+cardId,{timeout:5000}).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}
return{getCardsByUserId:getCardsByUserId,getCardDetails:getCardDetails};
}]);
})();