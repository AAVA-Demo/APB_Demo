(function(){
'use strict';
angular.module('creditCardApp')
.directive('chartDirective',function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<canvas></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('data',function(newData){
if(!newData)return;
if(chart){
chart.destroy();
}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,{
type:scope.type||'bar',
data:newData,
options:{responsive:true,maintainAspectRatio:false}
});
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();