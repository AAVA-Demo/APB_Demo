(function(){
'use strict';
angular.module('creditCard.cardManagement').service('CardApiService',['$http','$q','AuthService','CardRepositoryService',function($http,$q,AuthService,CardRepositoryService){
var self=this;
self.getCardsByIds=function(cardIds){
if(!cardIds||cardIds.length===0){return $q.resolve([]);}
var cached=CardRepositoryService.getCachedCards(cardIds);
if(cached.length===cardIds.length){return $q.resolve(cached);}
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
var url='/api/cards?ids='+cardIds.join(',');
return $http.get(url,config).then(function(response){
CardRepositoryService.cacheCards(response.data);
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();