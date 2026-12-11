(function(){
'use strict';
angular.module('cardManagementModule').directive('cardDetail',[function(){
return{
restrict:'E',
scope:{card:'=',spending:'='},
templateUrl:'src/app/directives/cardDetail.html',
link:function(scope,element,attrs){}
};
}]);
})();