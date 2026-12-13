(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileAPIService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
this.getUserCardAssociations=function(){
return AuthService.getUserToken().then(function(token){
return $http.get(API_CONFIG.baseUrl+'/api/user/cards',{headers:{Authorization:'Bearer '+token},timeout:API_CONFIG.timeout}).then(function(resp){
return resp.data;
});
});
};
}]);
})();