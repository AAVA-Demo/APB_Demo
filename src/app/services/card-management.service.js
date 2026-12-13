(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['$http','$q',function($http,$q){
var apiBase='/api/cards';
var cache={};
var cacheTTL=300000;
this.getAllCards=function(){
var now=Date.now();
if(cache.cards&&cache.timestamp&&(now-cache.timestamp)<cacheTTL){
return $q.resolve(cache.cards);
}
return $http.get(apiBase).then(function(response){
cache.cards=response.data;
cache.timestamp=now;
return response.data;
},function(error){
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return $http.get(apiBase+'/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();