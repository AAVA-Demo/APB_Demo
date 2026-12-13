(function(){
'use strict';
angular.module('dashboardModule').directive('responsiveLayout',['$window',function($window){
return{restrict:'A',link:function(scope,element,attrs){
const applyLayout=function(){
const width=$window.innerWidth;
if(width<576){
element.addClass('xs-layout');
}else if(width<768){
element.addClass('sm-layout');
}else if(width<992){
element.addClass('md-layout');
}else{
element.addClass('lg-layout');
}
};
applyLayout();
angular.element($window).on('resize',applyLayout);
scope.$on('$destroy',function(){
angular.element($window).off('resize',applyLayout);
});
}};
}]);
})();