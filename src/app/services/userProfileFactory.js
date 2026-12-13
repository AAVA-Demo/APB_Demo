(function(){
'use strict';
angular.module('creditCardApp').factory('userProfileFactory',['$http','$q',function($http,$q){
var baseUrl='/api/user/profile';
var mockProfile={userId:'U001',userName:'John Doe',associatedCardIds:['C001','C002','C003']};
return{
getUserProfile:function(){
return $q.resolve(mockProfile);
}
};
}]);
})();