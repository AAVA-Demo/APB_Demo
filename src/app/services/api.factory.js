(function(){
'use strict';
angular.module('creditCardApp').factory('ApiFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var baseUrl='/api';
function request(method,url,data,params){
var config={method:method,url:baseUrl+url,headers:{'Authorization':'Bearer '+AuthService.getToken(),'Content-Type':'application/json'}};
if(data){config.data=data;}
if(params){config.params=params;}
return $http(config).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{get:function(url,params){return request('GET',url,null,params);},post:function(url,data){return request('POST',url,data);},put:function(url,data){return request('PUT',url,data);},delete:function(url){return request('DELETE',url);}};
}]);
})();