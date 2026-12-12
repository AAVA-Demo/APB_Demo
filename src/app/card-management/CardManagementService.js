(function(){
'use strict';
angular.module('cardManagementModule',['ngResource']).factory('CardManagementService',['$http','AuthService','$cacheFactory',function($http,AuthService,$cacheFactory){
var apiBase='https://api.example.com';
var cache=$cacheFactory('cardCache');
function addCard(cardData){
return $http.post(apiBase+'/api/cards',cardData,{headers:{'Authorization':'Bearer '+AuthService.getToken()}}).then(function(response){
cache.removeAll();
return response.data;
});}
function getCardById(cardId){
var cacheKey='card_'+cardId;
var cached=cache.get(cacheKey);
if(cached){return Promise.resolve(cached);}
return $http.get(apiBase+'/api/cards/'+cardId,{headers:{'Authorization':'Bearer '+AuthService.getToken()}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
});}
return{addCard:addCard,getCardById:getCardById};
}]);
})();