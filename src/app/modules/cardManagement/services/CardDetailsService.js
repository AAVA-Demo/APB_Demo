(function(){
'use strict';
angular.module('creditCardApp')
.service('CardDetailsService',['$http','$q','AuthService',function($http,$q,AuthService){
this.getUserCards=function(){
var token=AuthService.getAuthToken();
if(!token){
return $q.reject('Not authenticated');
}
return $http.get('/api/users/current/cards').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
this.getCardDetails=function(cardId){
return $http.get('/api/cards/'+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();