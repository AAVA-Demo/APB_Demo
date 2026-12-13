(function(){
'use strict';
angular.module('cardManagement').service('CardDataService',['$http','$q',function($http,$q){
var API_BASE='/api/cards';
this.getCardsByIds=function(cardIds){
if(!cardIds||cardIds.length===0){
return $q.resolve([]);
}
var url=API_BASE+'?ids='+cardIds.join(',');
return $http.get(url).then(function(response){
return response.data||[];
},function(error){
console.error('Error fetching cards by IDs:',error);
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return $http.get(API_BASE+'/'+cardId+'/details').then(function(response){
return response.data;
},function(error){
console.error('Error fetching card details:',error);
return $q.reject(error);
});
};
}]);
})();