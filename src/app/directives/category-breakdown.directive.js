(function(){
'use strict';
angular.module('creditCardApp').directive('categoryBreakdown',[function(){
return{restrict:'E',scope:{data:'='},link:function(scope,element){
const canvas=document.createElement('canvas');
element.append(canvas);
const ctx=canvas.getContext('2d');
let chartInstance=null;
scope.$watch('data',function(newVal){
if(newVal&&Array.isArray(newVal)){
if(chartInstance){chartInstance.destroy();}
const labels=newVal.map(d=>d.category);
const data=newVal.map(d=>d.totalAmount);
chartInstance=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending',data:data,backgroundColor:'#36A2EB'}]},options:{responsive:true,maintainAspectRatio:false}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();