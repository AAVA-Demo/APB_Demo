(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',ApiGatewayService);
ApiGatewayService.$inject=['$http'];
function ApiGatewayService($http){
const baseUrl='/api';
this.get=function(endpoint,params){
return $http({method:'GET',url:baseUrl+endpoint,params:params,headers:{'Authorization':'Bearer '+getToken()}});
};
this.post=function(endpoint,data){
return $http({method:'POST',url:baseUrl+endpoint,data:data,headers:{'Authorization':'Bearer '+getToken()}});
};
function getToken(){
return localStorage.getItem('authToken')||'mock-token-12345';
}
}
})();