(function(){
'use strict';
angular.module('dashboard.module').directive('responsiveLayout',['$window',function($window){
return{
restrict:'A',link:function(scope,element,attrs){
var w=angular.element($window);
scope.getWindowDimensions=function(){
return{w:w.width()};};
scope.$watch(scope.getWindowDimensions,function(newVal,oldVal){
if(newVal.w<768){
element.addClass('mobile-layout');
}else{
element.removeClass('mobile-layout');
}
},true);
w.bind('resize',function(){
scope.$apply();
});
}
};
}]);})();