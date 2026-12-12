(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardService',['$http','$q','$cacheFactory','AuthenticationService',function($http,$q,$cacheFactory,AuthenticationService){
var cache=$cacheFactory('cardCache');
function getAllUserCards(userId){
var cacheKey='cards_'+userId;
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
var token=AuthenticationService.getToken();
return $http.get('/api/users/'+userId+'/cards',{headers:{Authorization:'Bearer '+token}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
return $q.reject(error);
});
}
function getCardById(cardId){
var token=AuthenticationService.getToken();
return $http.get('/api/cards/'+cardId,{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
function getAllCards(){
var token=AuthenticationService.getToken();
return $http.get('/api/cards',{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{getAllUserCards:getAllUserCards,getCardById:getCardById,getAllCards:getAllCards};
}]);
})();