(function(){
'use strict';
angular.module('dashboardKpiModule').directive('responsiveLayout',['$window',function($window){
return{restrict:'A',link:function(scope,element){
const adjustLayout=function(){
const width=$window.innerWidth;
if(width<768){
element.addClass('mobile');
}else{
element.removeClass('mobile');
}
};
adjustLayout();
angular.element($window).on('resize',adjustLayout);
scope.$on('$destroy',function(){
angular.element($window).off('resize',adjustLayout);
});
}};
}]);
})();