(function(){
'use strict';
angular.module('creditCardApp')
.directive('visualizationDirective',[function(){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@'
},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='viz-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newVal){
if(newVal&&newVal.labels&&newVal.data){
var canvas=document.getElementById(scope.canvasId);
if(canvas){
new Chart(canvas,{
type:scope.chartType||'bar',
data:{
labels:newVal.labels,
datasets:[{
label:'Amount',
data:newVal.data,
backgroundColor:'rgba(54,162,235,0.6)',
borderColor:'rgba(54,162,235,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}
}
});
}
};
}]);
})();