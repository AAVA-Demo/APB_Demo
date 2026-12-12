(function(){
'use strict';
angular.module('creditCardApp')
.directive('chartDirective',[function(){
return{
restrict:'E',
scope:{
data:'=',
type:'@'
},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newVal){
if(newVal&&newVal.labels&&newVal.data){
var ctx=document.getElementById(scope.chartId);
if(ctx){
new Chart(ctx,{
type:scope.type||'bar',
data:{
labels:newVal.labels,
datasets:[{
label:'Spending',
data:newVal.data,
backgroundColor:'rgba(75,192,192,0.6)',
borderColor:'rgba(75,192,192,1)',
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