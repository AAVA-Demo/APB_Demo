(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',['$http','$q','AuthService',function($http,$q,AuthService){
const BASE_URL='/api';
this.get=function(endpoint,params){
const token=AuthService.getToken();
return $http({method:'GET',url:BASE_URL+endpoint,params:params||{},headers:{'Authorization':'Bearer '+token,'Content-Type':'application/json'}}).then(function(response){return response.data;}).catch(function(error){return $q.reject(error);});
};
this.post=function(endpoint,data){
const token=AuthService.getToken();
return $http({method:'POST',url:BASE_URL+endpoint,data:data,headers:{'Authorization':'Bearer '+token,'Content-Type':'application/json'}}).then(function(response){return response.data;}).catch(function(error){return $q.reject(error);});
};
}]);
})();