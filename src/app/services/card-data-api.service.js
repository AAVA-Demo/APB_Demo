(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataAPIService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var self=this;
this.getCards=function(){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/cards',{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
},function(err){
return $q.reject(err);
});
});
};
this.getCardsByIds=function(ids,page,size){
return AuthService.getUserToken().then(function(token){
var params={ids:ids.join(','),page:page||1,size:size||10};
return $http.get(API_CONFIG.baseUrl+'/api/cards',{params:params,headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
this.getCardById=function(cardId){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/cards/'+cardId,{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
}]);
})();