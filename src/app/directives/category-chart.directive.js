(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{restrict:'E',scope:{analyticsData:'=',onDrillDown:'&'},link:function(scope,element){
const canvas=document.createElement('canvas');
element.append(canvas);
const ctx=canvas.getContext('2d');
let chartInstance=null;
scope.$watch('analyticsData',function(newVal){
if(newVal&&newVal.categoryBreakdown){
if(chartInstance){chartInstance.destroy();}
const labels=newVal.categoryBreakdown.map(c=>c.category);
const data=newVal.categoryBreakdown.map(c=>c.totalAmount);
const backgroundColor=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColor}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=labels[index];
scope.onDrillDown({category:category});
scope.$apply();
}
}}});
}
});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();