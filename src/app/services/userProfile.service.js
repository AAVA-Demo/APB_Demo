(function(){
'use strict';
angular.module('creditCardApp')
.service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getUserPreferences=function(){
return $http.get('/api/user/preferences').then(function(response){
return response.data;
},function(error){
return{sortBy:'date',sortOrder:'desc'};
});
};
self.updateUserPreferences=function(preferences){
return $http.put('/api/user/preferences',preferences).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();