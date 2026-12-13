(function(){
'use strict';
angular.module('creditCardApp').service('ApiGatewayService',ApiGatewayService);
ApiGatewayService.$inject=['$http','$q','AuthService'];
function ApiGatewayService($http,$q,AuthService){
var baseUrl='/api';
this.get=function(endpoint,params){
return makeRequest('GET',endpoint,null,params);};
this.post=function(endpoint,data){
return makeRequest('POST',endpoint,data);};
this.put=function(endpoint,data){
return makeRequest('PUT',endpoint,data);};
this.delete=function(endpoint){
return makeRequest('DELETE',endpoint);};
function makeRequest(method,endpoint,data,params){
var config={method:method,url:baseUrl+endpoint,headers:{'Authorization':'Bearer '+AuthService.getToken(),'Content-Type':'application/json'},data:data,params:params};
return $http(config).then(function(response){
return response.data;},function(error){
return $q.reject(error);});}}
})();