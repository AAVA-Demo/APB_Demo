(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['$http','$q',function($http,$q){
const svc=this;
svc.getAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data;
},function(err){
return $q.reject(err);
});
};
svc.getCardById=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(err){
return $q.reject(err);
});
};
}]);
})();